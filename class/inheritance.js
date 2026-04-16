//difference between prototype and inheritance is code reusability is not possible in prototype but possible in inheritance.
//concept of oops is based on inheritance and prototype(hidden  property  ) is the mechanism that enables inheritance in javascript. 

//class parent{}
//class child extends parent{};

// class person {
//     end(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
// }

// class engineer extends person{
//     work(){
//         console.log("solve problem");
//     }
// }

// let riyaobj=new engineer();
// console.log(riyaobj); //engineer {__proto__: person}
// console.log(riyaobj.end());
// console.log(riyaobj.sleep());
// console.log(riyaobj.work());

//if child & parent class have same method then child class method will be called and it is called method overriding


//method overriding 
// class person {
//     end(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
// //method overriding 
//     work(){
//         console.log("no oooo problem");
//     }
// }

// class engineer extends person{
//     work(){
//         console.log("solve problem");
//     }
// }

// let riyaobj=new engineer();
// console.log(riyaobj); //engineer {__proto__: person}
// console.log(riyaobj.end());
// console.log(riyaobj.sleep());
// console.log(riyaobj.work());

//super keyword is used to call the constructor of parent class and it is used to access the properties and method of parent class in child class
// class person {
//     constructor(name){
//         this.name=name;
//     }
//     end(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
// }

// class engineer extends person{
//     constructor(name,age){
//         super(name); //to invoke parent class constructor and must be called before this keyword in child class constructor
//         //if super is not called in a child ,js will throw an error because we are trying to access parent class properties without calling super
//         this.age=age;
//     }
//     work(){
//         console.log("solve problem");
//     }
// }

// let riyaobj=new engineer("riya",25);
// console.log(riyaobj); //engineer {__proto__: person}
// console.log(riyaobj.end());
// console.log(riyaobj.sleep());
// console.log(riyaobj.work());

//you are creating a website for your collage. create a class user with 2 properties name,email it has a method class viewData that allows
//user to view websitedata  create a new class called admin which inherit from user.
//add a new method called editData to admin that allows it to edit website data.

class user{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    viewData(){
        console.log(`${this.name} is viewing website data`);
    }
}
class admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editData(){
        console.log("edit website Data") ;  
     }
}
let abc=new user("hello","esdrtfg@gmail.com");
console.log(abc);
console.log(abc.viewData());
let obj=new admin("riya","riyakhan@gmail.com");
console.log(obj);
console.log(obj.viewData());
console.log(obj.editData());

//there is no limit to put super keyword in child class but it must be called before this keyword in child class constructor
//
