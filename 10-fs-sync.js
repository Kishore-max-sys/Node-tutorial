const {readFileSync,writeFileSync}=require('fs');
const first=readFileSync('./content/first.txt','utf8');
const second=readFileSync('./content/subfolder/second.txt','utf8');
console.log(first,second);
writeFileSync(
    './content/result-sync.txt',
    `Hey here are my ${first} and ${second}`
);
writeFileSync(
    './content/result-sync.txt',
    ' Hello Moto\n',
    {flag: 'a'}
);