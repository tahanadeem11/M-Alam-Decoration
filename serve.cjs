// tiny static server:  npm start  ->  http://localhost:5188
const http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.webmanifest':'application/manifest+json'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';
 let f=path.join(__dirname,path.normalize(p));if(!path.extname(f)&&fs.existsSync(f+'.html'))f+='.html';if(!f.startsWith(__dirname)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404,{'Content-Type':T['.html']});const n=path.join(__dirname,'404.html');return r.end(fs.existsSync(n)?fs.readFileSync(n):'Not found')}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(5188,()=>console.log('http://localhost:5188'));
