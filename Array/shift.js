let number=[1,2,3,4,5,6];
number.unshift(0); // Adding a new element at the beginning of the array
console.log(number); // Output: [0, 1, 2, 3, 4, 5]

number.shift(); // Removing the first element of the array
console.log(number); // Output: [1, 2, 3, 4, 5]

number.slice(1,3); // Removing elements from index 1 to 2 (not including index 3)
console.log(number); // Output: [1, 4, 5]

number.splice(2,2,101,102); // Removing 2 elements starting from index 2
console.log(number); // Output: [1, 4, 101, 102]

number.splice(1,0,50); // Adding a new element at index 1 without removing any elements
console.log(number); // Output: [1, 50, 4, 101, 102]

number.splice(2,0,201,202); // Adding new elements at index 2 without removing any elements before index 2 
console.log(number); // Output: [1, 50, 201, 202, 4, 101, 102]


let arr=["Google","Facebook","Amazon","Apple","Microsoft","Netflix"];
arr.slice(0,1); // Removing the first element of the array
console.log(arr); // Output: ["Facebook", "Amazon", "Apple", "Microsoft", "Netflix"]

arr.splice(1,1,"Rozorpay");
console.log(arr); // Output: ["Facebook", "Rozorpay", "Amazon", "Apple", "Microsoft", "Netflix"]

arr.push("Twitter"); // Adding a new element at the end of the array
console.log(arr); // Output: ["Facebook", "Rozorpay", "Amazon", "Apple", "Microsoft", "Netflix", "Twitter"]
