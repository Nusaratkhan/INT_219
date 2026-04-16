//constructor method is: special method for creating and initializing an object created with a class. 
//It is called automatically when a new instance of the class is created. 
// The constructor method is defined using the keyword "constructor" followed by parentheses and curly braces. 
// Inside the constructor, we can set initial values for the object's properties or perform any setup tasks needed 
// for the object to function properly.

class toyotaCar{
    constructor(brand,milage){
        this.brand=brand;
        this.milage=milage;
    }
    start(){
        console.log("starting");
    }
    stop(){
        console.log("stopping")
    }
}

let fortuner=new toyotaCar("Ford",100);
console.log(fortuner.brand);
console.log(fortuner.milage);

let lexus = new toyotaCar();
console.log(lexus.brand); //undefined because we did not pass any argument to the constructor

lexus.brand="lexus";
console.log(lexus);
