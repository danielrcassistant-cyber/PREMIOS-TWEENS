import {reply,body,code} from './_shared.mjs';
export default async function handler(req){return (await body(req)).code===code?reply(200,{ok:true}):reply(401,{error:'Código de acceso incorrecto.'})}
