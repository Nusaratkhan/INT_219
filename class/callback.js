//Synchrounus 

function sum(a,b){
    console.log(a+b);
}
function calculator(num1,num2,callback){
    callback(num1,num2);
}

//Asynchronous programming 
const hello=()=>{
    console.log("Hello");
}
setTimeout(hello,2000);

//asynchronous example 2 of callback :
function getdata(dataid){
    setTimeout(()=>{
        console.log("data",dataid);
    },2000);
}//parallel execution of code, getdata will be executed after 2 second but
//  the next line of code will be executed immediately without waiting for getdata to complete
getdata(1);
getdata(2);
getdata(3);
//all three getdata will be executed immediately one after another
//each call sets a setimeout of 2 sec
//since they all start at almost the same time,timers run parallel
//start all -> wait -> all execute

//if you want sequential output (1->2->3)
//wait->1->wait->2->wait->3

//pyramid of dom callback //to achive the sequential execution of code we can use nested callbacks
//  but it can lead to callback hell or pyramid of doom
function getdata(dataid,callback){
    setTimeout(()=>{
        console.log("data",dataid);
        callback();
    },2000);
}
getdata(1,()=>{
    getdata(2,()=>{
        getdata(3,()=>{
            console.log("All data fetched");
        });
    });
});

//promises is an alternative to callback and it is used to handle asynchronus operations in js .To avoid callback hell and make code more readable and maintainable.
//  A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
//resolve and reject are two functions that are used to control the state of a promise.
//3 states of promise : pending, fulfilled, rejected
//pending: initial state, neither fulfilled nor rejected
//fulfilled: operation completed successfully
//rejected: operation failed

//declare: let promise=new promise((resolve,reject)=>{.....})


