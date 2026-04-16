/*reduce Method -> performs some operations and reduce the array to a single value. 
it returns a single value by applying a callback function to each element of the array, accumulating the result.*/

//eg.sum of all elements in an array
let arr=[1,2,3,4,5];
let sum=arr.reduce((prev,curr)=>{
    return prev+curr;  //prev is the accumulated value from the previous iterations, and curr is the current element being processed in the array.
});
console.log(sum); // Output: 15

let arr1=[89,96,67,89];
let max=arr1.reduce((prev,curr)=>{
    return prev>curr?prev:curr; //prev is the accumulated value from the previous iterations, and curr is the current element being processed in the array. This line compares the previous maximum value (prev) with the current element (curr) and returns the greater of the two.
   // return Math.max(prev,curr);
});
console.log(max); // Output: 96


//take a number n as input from user .create an array from 1 to n;

let n=Number(prompt("enter a number"));
let arr3=[];
for(let i=1;i<=n;i++){
    arr3.push(i);
}

// let arr2=Array.from({length:n},(val,idx)=>{
//     return idx+1; 
// }); 

console.log(arr3); // Output: [1, 2, 3, 4, 5,6,7,8,9]

//use reduce to calculate sum of all numbers;

let sum1=arr3.reduce((prev,curr)=>{
    return prev+curr; 
});
console.log(sum1); // Output: 45

let fact=arr3.reduce((prev,curr)=>{
    return prev*curr;
});
console.log(fact); // Output: 362880
