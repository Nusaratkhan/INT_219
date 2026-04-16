/*
Map Method -> The map() method creates a new array populated with the results of calling a provided function on every element in the calling array.
It is a higher-order function that takes a callback function as an argument and applies it to each element of the array.
The map() method does not modify the original array but instead returns a new array with the transformed values.
*/

let num=[67,89,39];
let numArr=num.map((val)=>{
    return val;
})
console.log(numArr); // Output: [67, 89, 39]

let num1=[67,89,39];
let numArr1=num1.map((val)=>{
    return val*val;
})      
console.log(numArr1); // Output: [4489, 7921, 1521]

