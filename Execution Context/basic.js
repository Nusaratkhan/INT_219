//environment where ja code runs
//manage variable 
//global execution context-created first when js program starts ,only one golbal context exists
//store golabal variable and function using this keyword
//this keyword in global context refers to the global object (window in browser, global in node.js)
//global execution context has two phases: creation phase and execution phase
//creation phase: memory is allocated for variables and functions, variables are initialized with undefined, functions are stored in memory
//execution phase: code is executed line by line, variables are assigned values, functions are executed when called 

//function execution context: created when a function is called, multiple function execution context can exist at the same time, each function has its own execution context
//function execution context has three components: variable environment, scope chain, this keyword
//variable environment: stores local variables and function parameters
//scope chain: determines the accessibility of variables and functions in the current execution context,
//  it is created by linking the variable environment of the current execution context with the variable environment of its parent execution context
//this keyword in function execution context refers to the object that is calling the function,
//  it can be different based on how the function is called (method call, constructor call, etc.)

//execution flow => microtasks->macrotask->microtasks->...
//microtasks: promises, process.nextTick, mutation observers
//macrotasks: setTimeout, setInterval, setImmediate, I/O operations