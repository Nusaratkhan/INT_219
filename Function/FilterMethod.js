let arr=[1,2,3,4,5,6];
let evenArr=arr.filter((val)=>{
    return val%2==0;
})
console.log(evenArr); // Output: [2, 4, 6]
console.log(arr); // Output: [1, 2, 3, 4, 5, 6] (original array remains unchanged)

//we are given array of marks of student .filter out the marks which are greater than or equal 90% 
let marks=[85,92,78,90,88]; 
let topMarks=marks.filter((val)=>{
    return val>=90;
})
console.log(topMarks); // Output: [92, 90]  
