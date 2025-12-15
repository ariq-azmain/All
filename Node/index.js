const http = require('http');
const fs = require('fs');

port = 3000;
const file = (fn, sc,req,res) => {
  fs.readFilr(fn,'utf-6', (err,data) =>{
    if(err){
      console.log(err);
    }else{
      res.writeHead(200,{'Content-Type':'text/html'});
      res.write(data);
    }
  })
};
const server = http.createServer((req,res) => {
  if(req.url === '/'){
    file('index.html',200,req,res);
  }
  else if(req.url === '/about'){
    file('about.html',200,req,res);
  }
  else if(req.url === '/contact'){
    file('contact.html',200,req,res);
  }
  else{
    file('404.html',404,req,res);
  }
});
server.listen(port,()=>{
  console.log('susses')
});