import http from 'node:http';
import {randomBytes,timingSafeEqual} from 'node:crypto';
import {spawn} from 'node:child_process';
import {readFile,mkdir,writeFile,access} from 'node:fs/promises';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {config,ipv4,key,tunnel,parseHandshake,publicKeyFromOutput,allowedRequest,origin} from './core.mjs';
const here=dirname(fileURLToPath(import.meta.url)), token=randomBytes(32).toString('hex');
const windows=process.platform==='win32';
const pf=process.env.ProgramW6432||process.env.ProgramFiles||'C:\\Program Files', sys=process.env.SystemRoot||'C:\\Windows';
const wg=join(pf,'WireGuard','wg.exe'),wireguard=join(pf,'WireGuard','wireguard.exe'),ssh=join(sys,'System32','OpenSSH','ssh.exe'),sc=join(sys,'System32','sc.exe'),icacls=join(sys,'System32','icacls.exe'),ps=join(sys,'System32','WindowsPowerShell','v1.0','powershell.exe');
const dir=join(process.env.LOCALAPPDATA||here,'NexusHostVPN'),conf=join(dir,tunnel+'.conf'),service='WireGuardTunnel$'+tunnel;
let busy=false;
const exists=async p=>{try{await access(p);return true}catch{return false}};
function run(file,args,input='',timeout=15000){return new Promise((resolve,reject)=>{
 const p=spawn(file,args,{shell:false,windowsHide:true,stdio:['pipe','pipe','pipe']});let out='',err='',overflow=false;
 const timer=setTimeout(()=>p.kill(),timeout);
 const collect=(which,d)=>{if(which===0)out+=d;else err+=d;if(out.length+err.length>1024*1024){overflow=true;p.kill()}};
 p.stdout.setEncoding('utf8').on('data',d=>collect(0,d));p.stderr.setEncoding('utf8').on('data',d=>collect(1,d));p.stdin.on('error',()=>{});
 p.on('error',e=>{clearTimeout(timer);reject(Error(e.code||'Не удалось запустить процесс'))});
 p.on('close',code=>{clearTimeout(timer);if(code===0&&!overflow)resolve(out);else reject(Error(file.split(/[\\/]/).at(-1)+' завершился с ошибкой ('+(code??'timeout')+'). Проверьте права, SSH, журнал VPS и настройки сети.'))});p.stdin.end(input)
})}
async function installed(){return windows&&await exists(wg)&&await exists(wireguard)}
async function state(){const available=await installed(),configured=windows&&await exists(conf);let host=null;
 if(configured){const match=(await readFile(conf,'utf8')).match(/^Endpoint = (\d+\.\d+\.\d+\.\d+):51820$/m);if(match)host=match[1]}
 let serviceState='unavailable',hs={lastHandshake:null,handshakeFresh:false};
 if(available){serviceState='unknown';try{const x=(await run(ps,['-NoProfile','-NonInteractive','-Command',"$ErrorActionPreference='Stop'; $s=Get-Service -Name 'WireGuardTunnel$NexusHost' -ErrorAction SilentlyContinue; if($null -eq $s){'absent'}else{[int]$s.Status}"])).trim();serviceState=({'4':'running','1':'stopped','2':'starting','3':'stopping',absent:'absent'})[x]||'unknown'}catch{}
 if(serviceState==='running'){try{hs=parseHandshake(await run(wg,['show',tunnel,'latest-handshakes']))}catch{}}}
 return {available,configured,host,platform:process.platform,serviceState,...hs,busy}
}
function sshArgs(host){return ['-o','BatchMode=yes','-o','StrictHostKeyChecking=yes','-o','ConnectTimeout=10','root@'+ipv4(host)]}
async function provision(host){
 ipv4(host);if(!await installed())throw Error('Установите WireGuard для Windows');if(await exists(conf))throw Error('Профиль уже существует; перезапись запрещена');if(!await exists(ssh))throw Error('Установите OpenSSH Client');if((await state()).serviceState!=='absent')throw Error('Сначала остановите существующий туннель');
 await mkdir(dir,{recursive:true});await run(icacls,[dir,'/inheritance:r','/grant:r','*S-1-5-18:(OI)(CI)F','*S-1-5-32-544:(OI)(CI)F']);
 const priv=key((await run(wg,['genkey'])).trim()),pub=key((await run(wg,['pubkey'],priv+'\n')).trim());
 const script=await readFile(join(here,'provision.sh'),'utf8');
 // Save the local private key in a restricted recovery file before remote changes.
 const recovery=join(dir,'pending.key');await writeFile(recovery,priv+'\n',{flag:'wx',mode:0o600});
 const result=await run(ssh,[...sshArgs(host),'bash','-s','--',pub],script,240000);
 await writeFile(conf,config({host,privateKey:priv,serverKey:publicKeyFromOutput(result)}),{flag:'wx',mode:0o600});
 const {unlink}=await import('node:fs/promises');await unlink(recovery)
}
async function connect(){const s=await state();if(!s.available||!s.configured)throw Error('Нет локального профиля');if(s.serviceState==='running')return;if(s.serviceState==='stopped')await run(sc,['start',service]);else if(s.serviceState==='absent')await run(wireguard,['/installtunnelservice',conf]);else throw Error('Неизвестное состояние службы')}
async function disconnect(){const s=await state();if(!s.available)throw Error('WireGuard недоступен');if(s.serviceState==='absent')return;if(!['running','stopped'].includes(s.serviceState))throw Error('Нельзя безопасно остановить службу');await run(wireguard,['/uninstalltunnelservice',tunnel])}
async function ip(){return ipv4((await run(join(sys,'System32','curl.exe'),['-4','--noproxy','*','--fail','--silent','--max-time','10','https://api.ipify.org'])).trim())}
function reply(res,code,data,type='application/json'){res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"});res.end(type==='application/json'?JSON.stringify(data):data)}
async function body(req){let s='';for await(const chunk of req){s+=chunk;if(s.length>2048)throw Error('Слишком большой запрос')}return JSON.parse(s||'{}')}
function authorized(req){const x=req.headers['x-nexus-token'];return typeof x==='string'&&Buffer.byteLength(x)===token.length&&timingSafeEqual(Buffer.from(x),Buffer.from(token))&&req.headers.origin===origin}
const server=http.createServer(async(req,res)=>{
 const navigation=req.method==='GET'&&['/','/index.html'].includes(req.url)&&req.headers.host==='127.0.0.1:18764'&&!req.headers.origin&&req.headers['sec-fetch-mode']==='navigate'&&req.headers['sec-fetch-dest']==='document';
 if(!navigation&&!allowedRequest(req.headers))return reply(res,403,{error:'Только локальный доступ'});
 try{
  const path=new URL(req.url,origin).pathname;
  if(req.method==='GET'&&(path==='/'||path==='/index.html'))return reply(res,200,await readFile(join(here,'..','dist','index.html'),'utf8'),'text/html; charset=utf-8');
  if(req.method==='GET'&&path==='/api/session'&&req.headers['x-nexus-client']==='local')return reply(res,200,{token});
  if(req.method==='GET'&&path==='/api/status')return reply(res,200,await state());
  if(req.method!=='POST'||!authorized(req))return reply(res,403,{error:'Локальная авторизация обязательна'});
  if(!['/api/provision','/api/connect','/api/disconnect','/api/ip','/api/ssh-check'].includes(path))return reply(res,404,{error:'Неизвестное действие'});
  if(!windows)return reply(res,501,{error:'VPN доступен на Windows с WireGuard'});
  if(busy)return reply(res,409,{error:'Операция уже выполняется'});
  busy=true;try{const data=await body(req);
   if(path==='/api/provision')await provision(data.host);
   if(path==='/api/connect')await connect();
   if(path==='/api/disconnect')await disconnect();
   if(path==='/api/ssh-check'){await run(ssh,[...sshArgs(data.host),'true']);return reply(res,200,{ok:true})}
   if(path==='/api/ip')return reply(res,200,{ip:await ip()});
   return reply(res,200,{...await state(),busy:false})
  }finally{busy=false}
 }catch(e){reply(res,400,{error:e.message||'Ошибка операции'})}
});
server.listen(18764,'127.0.0.1',()=>console.log('NexusHost: '+origin));
