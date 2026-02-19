const {readFile,writeFile} = require('fs');
readFile('./content/first.txt','utf8',(err,result)=> {
    if(err){
        console.log(err);
        return;
    }
    const first=result;
    readFile('./content/subfolder/second.txt','utf8',(err,result)=> {
        if(err){
            console.log(err);
            return;
        }
        const second=result;
        console.log(first,second);
        writeFile(
            './content/result-async.txt',
            `Here are my ${first} and ${second}`,
            (err,result) => {
                if(err){
                    console.log(err);
                    return;
                }
                console.log(result);
                writeFile(
                    './content/result-async.txt',
                    'Hello Moto',
                    {flag : 'a'},
                    (err,result)=> {
                        if(err){
                            console.log(err);
                            return;
                        }
                        console.log(result);
                    }
                );
            }
        );
    });
});