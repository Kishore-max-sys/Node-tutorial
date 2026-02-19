//console.log(__dirname);
//console.log(__filename);
//console.log(module);
//console.log(process.version);
//console.log(process.platform);
/* 
setTimeout(() => {
    console.log("Rukku loves kishuu");
},2000);
*/
/*
setInterval(() => {
    console.log("Runs for every 2 seconds");
},2000);
*/
/*
const timeoutId=setTimeout(() => {
    console.log("This will not run");
},5000);
clearTimeout(timeoutId);
console.log("Timeout cleared");
*/
let count=0;
const intervalId=setInterval(() => {
    count++;
    console.log("Count: ",count);
    if(count==5){
        clearInterval(intervalId);
        console.log("Interval Stopped");
    }
},1000);
