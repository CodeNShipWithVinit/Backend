const http=require('http');
const port=8081;

const server=http.createServer((req,res)=>{

    res.writeHead(200, { 'Content-Type': 'application/json' });
    
    res.end(JSON.stringify({
        Name:"Vinit",
        Age:25,
        Gender:"Male"
    }));
})

server.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
});