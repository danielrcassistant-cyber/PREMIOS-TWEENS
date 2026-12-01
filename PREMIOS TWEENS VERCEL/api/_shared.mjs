import { Redis } from '@upstash/redis';
export const candidates={chicas:['Ling Rea','Elisset','Heizel','Jhancarlis','Nahomy','Angelica','Renata','Jessica','Antonella'],chicos:['Anderson','Angel','Greudys','Johann','José Luis','Juan Antonio','Nelson','Romer','Santiago','Sebastian','Daniel']};
export const redis=Redis.fromEnv();
export const code=process.env.ACCESS_CODE||'PREMIOSTWEENS2026';
export function reply(status,body){return new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})}
export async function body(req){try{return await req.json()}catch{return {}}}
export const open=async()=> (await redis.get('votometro:open'))!=='0';
export async function state(){const groups={};for(const cat of ['chicas','chicos']){const names=candidates[cat],counts=await redis.mget(...names.map(n=>`votometro:${cat}:${n}`));const total=counts.reduce((a,x)=>a+Number(x||0),0);groups[cat]=names.map((name,i)=>({name,percent:total?Math.round(Number(counts[i]||0)*1000/total)/10:0})).sort((a,b)=>b.percent-a.percent||a.name.localeCompare(b.name,'es'));}return {open:await open(),groups}}
