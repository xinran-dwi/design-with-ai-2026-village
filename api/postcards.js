import { neon } from '@neondatabase/serverless';

export default {fetch: receivePostcard};

async function receivePostcard(request){
  if(request.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}});
  if(request.headers.get('Origin')!==new URL(request.url).origin)return new Response(null,{status:403});
  if(!request.headers.get('Content-Type')?.startsWith('application/json'))return new Response(null,{status:415});
  if(Number(request.headers.get('Content-Length'))>4096)return new Response(null,{status:413});
  let input;
  try{
    const reader=request.body.getReader(),decoder=new TextDecoder();
    let bytes=0,body='';
    while(true){let chunk=await reader.read();if(chunk.done)break;bytes+=chunk.value.length;if(bytes>4096){await reader.cancel();return new Response(null,{status:413})}body+=decoder.decode(chunk.value,{stream:true})}
    input=JSON.parse(body+decoder.decode())
  }catch{return new Response(null,{status:400})}
  const message=typeof input?.message==='string'?input.message.trim():'';
  if(!message||message.length>500||typeof input?.id!=='string'||!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(input.id))return new Response(null,{status:400});
  try{
    const sql = neon(process.env.DATABASE_URL);
    await sql.query('INSERT INTO postcards (id, message) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING', [input.id, message]);
    return Response.json({delivered:true})
  }catch{return Response.json({delivered:false},{status:503})}
}
