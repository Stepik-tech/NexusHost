import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as delay} from 'node:timers/promises';
const url='http://127.0.0.1:18764';
test('local HTTP API rejects cross-origin and unauthenticated commands',async()=>{
 const p=spawn(process.execPath,['vpn/server.mjs'],{stdio:'ignore'});try{
 let ready=false;for(let i=0;i<50;i++){if(p.exitCode!==null)throw Error('server stopped');try{ready=(await fetch(url+'/api/status')).ok;if(ready)break}catch{}await delay(100)}
 assert.ok(ready);
 const response=await fetch(url);assert.equal(response.status,200);assert.match(await response.text(),/NexusHost/);
 assert.equal((await fetch(url+'/api/session')).status,403);
 assert.equal((await fetch(url+'/api/session',{headers:{'X-Nexus-Client':'local','Origin':'https://example.com'}})).status,403);
 assert.equal((await fetch(url+'/api/connect',{method:'POST',headers:{Origin:url},body:'{}'})).status,403);
 const session=await fetch(url+'/api/session',{headers:{'X-Nexus-Client':'local'}});assert.equal(session.status,200);const {token}=await session.json();assert.match(token,/^[a-f0-9]{64}$/);
 const state=await (await fetch(url+'/api/status')).json();assert.equal(state.platform,process.platform);
 if(process.platform!=='win32'){assert.equal(state.available,false);const r=await fetch(url+'/api/connect',{method:'POST',headers:{Origin:url,'X-Nexus-Token':token,'Content-Type':'application/json'},body:'{}'});assert.equal(r.status,501)}
 }finally{if(p.exitCode===null){p.kill();await once(p,'exit')}}
});
