//promises is an alternative to callback and it is used to handle asynchronus operations in js .To avoid callback hell and make code more readable and maintainable.
//  A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
//resolve and reject are two functions that are used to control the state of a promise.
//3 states of promise : pending, fulfilled, rejected
//pending: initial state, neither fulfilled nor rejected
//fulfilled: operation completed successfully
//rejected: operation failed

//declare: let promise=new promise((resolve,reject)=>{.....})
//no need to pass both resolve and reject, you can pass either one of them based on your requirement

let promise=new Promise((resolve,reject)=>{
    console.log("I am a promise");//pending state; //result =>undefined
    //resolve("Promise resolved successfully");//fulfilled state;
    reject("Promise rejected");//rejected state;//the result is an error object with the message "promise rejected"

})

//.then() method is used to handle the fulfilled state of a promise 
//.catch(error) methood is used to handle the rejected state of a promise

//promise chaning: you can chain multiple .then() and .catch() methods to handle the result of a promise and any errors that may occur during the execution of the promise.
//to handle the result of a promise in a sequintial manner,
//Each .then() returns a new promise,allowing us to perform additional
//operation on the result of the previous promise 

// function getdata(dataid){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(dataid===3){
//                 reject("Error:data fail to fetch"+dataid);
//                 //resolve("data 1 fetched");
//             }else{
//                 resolve("data "+dataid+" fetched");
//                 //reject("data not found");
//                 //resolve();
//             }
//         },2000);
// });
// }
getdata(1).then((result)=>{
    console.log(result);
    return getdata(2);
}).then((result)=>{
    console.log(result);
    return getdata(3);
}).then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.log(error);
});


//if a promises is rejected , the execution jumps to .catch() method and remaining . then() methods are skipped. 
// in the above example, since getdata(3) is rejected, the execution jumps to .catch() method and the remaining .then() method is skipped.
//it is handled by .catch() method 
//here we have multiple .then() and catch method to handle the result of each promises ,
// so we use async await to make the code more readable and maintainable.

//async await is a syntactic sugar over promises and it allows us to write asynchronous code in a synchronous manner.
//async return a promise 
//await it will pause the execution or wait for the promise to resolve or reject

function getdata(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(dataid===3){
                reject("Error:data fail to fetch"+dataid);
                //resolve("data 1 fetched");
            }else{
                //resolve("data "+dataid+" fetched");
                console.log("data",dataid);
                //reject("data not found");
                resolve();
            }
        },3000);
});
}
async function fetchData() {
    // try {
    //     const result1 = await getdata(1);
    //     console.log(result1);
    //     const result2 = await getdata(2);
    //     console.log(result2);
    //     const result3 = await getdata(3);
    //     console.log(result3);
    //     const result4 = await getdata(4);
    //     console.log(result4);
    // } catch (error) {
    //     console.log(error);
    // }
    await getdata(1).catch((err)=>{console.log(err);});
    console.log("after 1");
    await getdata(2).catch((err)=>{console.log(err);});
    console.log("after 2");
    await getdata(3).catch((err)=>{console.log(err);});
    await getdata(4).catch((err)=>{console.log(err);});
}
fetchData();
//each awit getData (id).catch(...) handles its own erroe;
//exceution continue even if one step fails;
//prevents the function from stopping 

//Question 1:in a weather forecasting application,demonstrate asynchronous execution
//using settimeout,promises,and async await to simulate 
//fetching weather data,processing the data, and displaying the weather report.

//Question 2: 
//In a ride booking application (like cab Services ),demonstrate asynchronous execution using setTimeout, promises, and async/await to simulate driver search ,
//ride confirmation, and trip completion.
function searchDriver(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Driver found");
        },3000);
    })
}

function confirmRide(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Ride confirmed");
        },2000);
    })
}

function completeTrip(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Trip completed");
        },1000);
    })
}
async function searchDriver() {    
}



