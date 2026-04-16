// loops are used to repeat a block of code until a specified condition is met. In JavaScript, there are several types of loops:

// 1. for loop - used to repeat a block of code a specified number of times


// for(let i=0; i<5; i++){
//     console.log("The value of i is", i);
// }

// 2. while loop - used to repeat a block of code while a specified condition is true


// let j=0;
// while(j<5){
//     console.log("The value of j is", j);
//     j++;
// }

// 3. do while loop - similar to while loop, but it executes the block of code once before checking the condition


// let k=0;
// do{
//     console.log("The value of k is", k);
//     k++;
// }while(k<5);

// 4. for...in loop - used to iterate over the properties of an object 
// 5. for...of loop - used to iterate over the values of an iterable object (like an array or a string)

// primitive data types (number, string, boolean, null, undefined, symbol) are immutable - cannot be changed after they are created
// non-primitive data types (object, array, function) are mutable - can be changed after they are created

//symbol used to create unique identifiers for objects - cannot be changed after they are created 

let str="Hello World";
let newStr=str.toUpperCase();
let g=str.toLowerCase();



console.log("Original string is: ", str);
console.log("New string is: ", newStr);
console.log("Another new string is: ", g);

let a=" musg  ";
console.log("Trimmed string is: ", a.trim());

console.log("Length of original string is: ", str.length);
console.log("slice of original string is: ", str.slice(0,5));
console.log("substring of original string is: ", str.substring(0,5));
console.log("substr of original string is: ", str.substr(0,5));

console.log ("Concatenation of strings is: ", str.concat(" ", a.trim()));

console.log("Index of 'o' in original string is: ", str.indexOf('o'));
console.log("Last index of 'o' in original string is: ", str.lastIndexOf('o'));

let str1="Hello nusratiennnuunnuhnnnt";
console.log(str1.replace("nusrat", "World"));

console.log(str1.replaceAll("n", "W"));
//console.log("Split of original string is: ", str.split(" "));


console.log(str1.charAt(0));
console.log(str1.charCodeAt(0));
// $ is called place holder in template literals - used to embed expressions in strings
let obj={
    item:"book",
    price:10
}

let output ="The cost of " + obj.item + " is " + obj.price;
console.log(output);

let output1 =`The cost of ${obj.item} is ${obj.price}`;
console.log(output1);
