import {isIP} from 'node:net';
export const origin='http://127.0.0.1:18764';
export const tunnel='NexusHost';
export function ipv4(s){if(typeof s!=='string'||isIP(s)!==4)throw Error('Укажите корректный IPv4');return s}
export function key(s){if(typeof s!=='string'||!/^[A-Za-z0-9+/]{43}=$/.test(s)||Buffer.from(s,'base64').length!==32)throw Error('Некорректный ключ WireGuard');return s}
export function config({host,privateKey,serverKey}){return ['[Interface]','PrivateKey = '+key(privateKey),'Address = 10.77.0.2/32, fd77:6e65:7875::2/128','DNS = 1.1.1.1','','[Peer]','PublicKey = '+key(serverKey),'Endpoint = '+ipv4(host)+':51820','AllowedIPs = 0.0.0.0/0, ::/0','PersistentKeepalive = 25',''].join('\n')}
export function publicKeyFromOutput(s){const m=s.match(/^NEXUS_PUBLIC_KEY=([A-Za-z0-9+/]{43}=)\r?$/m);if(!m)throw Error('VPS не вернул публичный ключ');return key(m[1])}
export function parseHandshake(s,now=Math.floor(Date.now()/1000)){const rows=s.trim().split(/\r?\n/).filter(Boolean).map(x=>Number(x.trim().split(/\s+/).at(-1))).filter(n=>Number.isSafeInteger(n)&&n>0&&n<=now+5);const latest=Math.max(0,...rows);return {lastHandshake:latest||null,handshakeFresh:latest>0&&now-latest<180}}
export function allowedRequest(h){return h.host==='127.0.0.1:18764'&&(!h.origin||h.origin===origin)&&(!h['sec-fetch-site']||['same-origin','none'].includes(h['sec-fetch-site']))}
