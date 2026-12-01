import {reply,state} from './_shared.mjs';
export default async function handler(){try{return reply(200,await state())}catch{return reply(500,{error:'No se pudo cargar el tablero.'})}}
