function myFunction(){
    console.log("this is a function");
    console.log("functions are reusable blocks of code that perform a specific task");
}
myFunction();

function sum(a,b){
    console.log(a+b)
}
sum(5,42);
let a=0;
let n="hello world";

let fun=(n)=>{
    for(let i=0;i<n.length;i++){
        if(n[i]=='a' || n[i]=='e' || n[i]=='i' || n[i]=='o' || n[i]=='u'){
            a++;
        }
    }
    console.log(a);
}
fun(n);

//Arrow function is a concise way to write functions in JavaScript.
//  It uses the "=>" syntax and does not have its own "this" context.
//  Arrow functions are often used for shorter functions or when you want to preserve the "this" context of the surrounding code.
let arr=[1,2,3,4,5];
arr.forEach(function printVal(val){ //each value at each index of the array is passed to the printVal function and printed
    console.log(val);
})

let arr1=[1,2,3,4,5];
arr1.forEach((val)=>{ //each value at each index of the array is passed to the printVal function and printed using arrow function
    console.log(val);
})

let arr2=["pune","delhi","mumbai","kolkata"];
arr2.forEach((val1,idx,arr2)=>{ //each value at each index of the array is passed to the printVal function and printed using arrow function with index and array parameters
    console.log(val1.toUpperCase(),idx,arr2);
})
// Higher order function /Method -> A higher-order function is a function that takes another function as an argument or returns a function as a result.
//  It allows you to treat functions as first-class citizens in JavaScript, enabling you to create more flexible and reusable code.

function higherOrderFunction(callback){
    // Do something before calling the callback
    console.log("Before callback");
    callback();
    // Do something after calling the callback
    console.log("After callback");
}

//Question-1 :for a given array of number print the square of each value using thr foreach loop

let arr3=[1,2,3,4,5,6];
arr3.forEach((val)=>{
    console.log(val*val);
})