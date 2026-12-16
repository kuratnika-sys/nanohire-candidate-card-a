import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const types={'.html':'text/html; charset=utf-8','.md':'text/plain; charset=utf-8','.png':'image/png','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const server=http.createServer(async(req,res)=>{
 try{
  const parsed=new URL(req.url,'http://127.0.0.1');
  const relative=decodeURIComponent(parsed.pathname).replace(/^\/+/, '')||'index.html';
  const target=path.resolve(root,relative);
  if(target!==root&&!target.startsWith(root+path.sep)){res.writeHead(403);res.end('Forbidden');return}
  const ext=path.extname(target);if(!types[ext]){res.writeHead(404);res.end('Not found');return}
  const body=await fs.readFile(target);res.writeHead(200,{'Content-Type':types[ext]});res.end(body);
 }catch{res.writeHead(404);res.end('Not found')}
});
server.listen(4173,'127.0.0.1',()=>console.log('NanoHire A: http://127.0.0.1:4173'));
server.on('error',error=>{console.error(error.message);process.exitCode=1});
