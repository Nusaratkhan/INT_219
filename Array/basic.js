// let marks = [85, 90, 78, 92, 88];
// console.log(marks); // Output: [85, 90, 78, 92, 88]
// console.log(marks[0]); // Output: 85
// console.log(marks.length); // Output: 5
// marks.push(95); // Adding a new mark to the array
// console.log(marks); // Output: [85, 90, 78, 92, 88, 95]
// console.log(typeof marks); // Output: "object"


let marks=[85,70,44,37,76,60];
let sum=0;
let avg=0;
for(let i=0;i<marks.length;i++){
    sum+=marks[i];
}
avg=sum/marks.length;
console.log("Sum:",sum);
console.log("Average:",avg);

let prices=[240,645,300,900,50];
let discount=0.1; // 10% discount
for(let i=0;i<prices.length;i++){

    prices[i]=prices[i]-(prices[i]*discount);
}
console.log("Discounted Prices:",prices);


let names=["Alice","Bob","Charlie","David"];
for(let i=0;i<names.length;i++){
    console.log("Hello, "+names[i]+"!");
}

let c=["red","green","blue","yellow"];
let d=c.slice(1,3);
console.log(d); // Output: ["green", "blue"]

let e=["apple","banana","cherry"];

console.log(names.concat(c)); // Output: ["Alice", "Bob", "Charlie", "David", "red", "green", "blue", "yellow"]
let g=names.concat(c,e);
console.log(g); // Output: ["Alice", "Bob", "Charlie", "David", "red", "green", "blue", "yellow", "apple", "banana", "cherry"]
