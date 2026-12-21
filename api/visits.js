import { neon } from '@neondatabase/serverless';

// GET reads the visit count; POST records one visit and returns the new count.
export default {fetch: visits};

async function visits(request){
  if(!['GET','POST'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, POST'}});
  if(request.method==='POST'&&request.headers.get('Origin')!==new URL(request.url).origin)return new Response(null,{status:403});
  try{
    const sql=neon(process.env.DATABASE_URL);
    const rows=request.method==='POST'
      ?await sql.query('UPDATE visits SET count = count + 1 WHERE id = 1 RETURNING count')
      :await sql.query('SELECT count FROM visits WHERE id = 1');
    return Response.json({count:Number(rows[0]?.count??0)},{headers:{'Cache-Control':'no-store'}})
  }catch{return Response.json({count:null},{status:503})}
}
