//synchronous programming is a programming paradigm that execurtes tasks sequentially, 
//where each task must complete before the next one begins. In synchronous programming,
//  the program waits for each task to finish before moving on to the next one. 
// This can lead to blocking and delays if a task takes a long time to complete,
//  as the program cannot proceed until that task is finished. 
// Synchronous programming is often used in simple applications or when tasks are dependent on each other, 
// but it can be inefficient for tasks that involve waiting for external resources or user input.

//first will complete than the next one will start next has to wait for first to complete;
//Asynchronous programming no blocking of flow of program,
//it allow multiple tasks to run concurrently without waiting for each other to complete.
//it allows to execute next instruction immediately 

//Asynchronous programming 

console.log("one");
console.log("two");

//set timeout is a built-in function in js that allows you to execute a function after a specified delay in milliseconds.
//two parameter callback fun and delay time in miliseconds;

setTimeout(()=>{
    console.log("Hello")

},4000); //timeout:4s=4000ms

console.log("three");

//one two three will be printed immediately but hello will be printed after 4 second 