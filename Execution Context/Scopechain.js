//This code shows how nested fuctions can access variables from:

//their own scope
//their parent function's scope
//the golbal scope 

let globalvar="I'm a global";

function outer (){
    let outervar ="I'm outer";
    //Error (outer cannot access inner's variables 
    //scopes chain only goes upward,not downward;

    function inner(){
        let innervar ="I'm inner";
        //inner can access its own scope, outer's scope, and global scope
        console.log(innervar);//own scope (found immediately)
        console.log(outervar); //outer's scope
        console.log(globalvar); //global scope
    }
    inner(); // Call the inner function
}

//outer can access its own scope and global scope, but not inner's scope
outer(); // Call the outer function

//scope chain for inner():
//inner's variable environment ->outer's variable Environment -> global variable environment 
//the scope chaion is the chain of lexical environment that used to resolve variable.

//when a variable is used, js searches in this order:
//1.In the current (local ) scope
//2.Then in the outer (parent)scope
///3.Then in the global scope

//lexical Scope:
//Means scope is decided by where code is written, not where it is called.
//each function creates its own scope-
//and has access to its outer(parent) scope.

//scope chain works upward only,not downward

//access Rules-
//inner functions can access its own variables, outer function variable & global variables.
//outer fun cannot inner variable.