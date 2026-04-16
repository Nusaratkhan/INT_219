//class Myclass{
// constructor(){
//     ...AbortController.
// }
//myMethod(){...}
// }
//let myObj=new myClass();

class toyotaCar{
    start(){
        console.log("car is starting");
    }
    stop(){
        console.log("car is stopping");
    }

    setBrand(brand){
        this.brand=brand; //brand with this keyword is object's property here,
        //brand after is the variable that is passed as an argument above in setBrand
    }
}

let fortuner=new toyotaCar();
fortuner.setBrand("toyota fortuner");
console.log(fortuner.brand); 

// console.log(fortuner);
// console.log(fortuner.start());
// console.log(fortuner.stop());

