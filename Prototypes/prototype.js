//A javascript object is an entity having state and behaviour (properties and method)
//js object have a special internal  hidden property called prototype 
//it is a reference to an object
//prototype is the actual mechanism in javascript that makes inheritance  possible 
//it enable inheritance ,meaning one object can use properties and method of another 
//objects can access properties from their prototype 
//we can set prototype using _ _proto_ _

// const student ={
//     fullName:"Nusarat Khan",
//     marks:99.98,
//     printMarks:function(){
//         console.log("marks= ",this.marks);//this refer to the current object,

//     },


// };
// console.log(student) //by default prototype object is secen with some properties and methods
// console.log(student.marks)
// console.log(printMarks);
// console.log(toString) 

// const employee={
//     calcTax(){
//         console.log("tax rate is (10%");
//     },
// };
// console.log(employee);
// console.log(employee.calcTax());


// const karan={
//     salary:50000,
// };

// const karan1={
//     salary:50000,
// };

// karan.__proto__=employee; //set the prototype
// console.log(karan);
// console.log(karan.calcTax())

// karan1.__proto__=employee; //set the prototype
// console.log(karan1);
// console.log(karan1.calcTax())

//prototype chaining  

//prototype chain :if a property or method is not found in the object
//js looks for it in the prototype, and so on until it reaches the end of the chain (null)

let animal={
    eats:true
};
let dog={
    barks:true
};

let puppy={
    cute:true
};

dog.__proto__=animal;
puppy.__proto__=dog;

console.log(puppy.cute); //true//own property //
console.log(puppy.barks);//true //from dog
console.log(puppy.eats);//true //from animal

//chain:
//puppy->dog->animal->object.prototype->null