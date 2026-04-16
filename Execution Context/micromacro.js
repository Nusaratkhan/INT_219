//MicroTask and Macrotask

console.log("Start");

setTimeout(() => {
  console.log("Inside setTimeout");//macrotask
}, 0);

Promise.resolve().then(() => {
  console.log("Inside Promise"); //microtask, it will execute before the macrotask (setTimeout)
  //  even though it is defined after it, because microtasks have higher priority than macrotasks in the event loop
});

//start->runs immeditately 
//setTimeout->goes to macrotask queue
//promises.then ->goes to Microtask queue
//end ->runs

//event loop:
//first ->execute All Microtasks 
//then->execute one macrotask

//After the current synchronous code finishes :
//First empty Microtask queue->then start Macrotasks

//After each Macrotask execution:
//Execute all Microtasks ->Then next Macrotask
