[Reading 9 lines from start (total: 9 lines, 0 remaining)]

const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname;
http.createServer((req,res)=>{
 const requested=decodeURIComponent((req.url||'/').split('?')[0]);
 const name=requested==='/'?'index.html':requested.split('/').filter(Boolean).join('/');
 const file=path.resolve(root,name);
 if(!file.startsWith(root)){res.writeHead(403);return res.end('Forbidden');}
 fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':path.extname(file)==='.html'?'text/html; charset=utf-8':'application/octet-stream'});res.end(data);});
}).listen(5500,'0.0.0.0',()=>console.log('Site disponível em http://localhost:5500'));