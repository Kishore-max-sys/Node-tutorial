const http=require('http');
const server=http.createServer((req,res)=> {
    if(req.url==='/'){
        res.write('Welcome to our Home Page');
        res.end();
    }
    else if(req.url==='/about'){
        res.end('Here is our Short History');
    }
    else{
        res.end(`
            <h1> OOPS! </h1>
            <p> Unable to find the page that you are looking for</p>
            <a href='/'>Back Home</a>
        `);
    }
});
server.listen(5000,()=> {
    console.log('Server running on port 5000');
});