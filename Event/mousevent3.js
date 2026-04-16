// event listener -> allows multiple handler for the same event 
// node.addEventListener(event,callback)  //callback is the event handler
// node.removeEventListener(event,callback)  //Npte: the callback should be same to remove

let btn1=document.getElementById("btn1");
btn1.addEventListener('click',()=>{
    console.log('button was clicked - handler1');

})

btn1.addEventListener('click',()=>{
    console.log('button was clicked - handler2');

})
const handler3=()=>{
    console.log('button was clicked - handler1');

};
btn1.addEventListener("click",handler3);

// btn1.addEventListener('click',()=>{
//     console.log('button was clicked - handler3'); //we canot remove like this we need to make fun 

// })

btn1.addEventListener('click',()=>{
    console.log('button was clicked - handler4');

})
