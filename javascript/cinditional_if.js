let age=18;
if(age>=18){
    console.log("You are eligible to vote");
}else{
    console.log("You are not eligible to vote");
}

let mode="light";
let color;

// triple equals operator (===) checks for both value and type equality. In this case, mode is a string and "dark" is also a string, so the comparison will work as expected.
if(mode==="dark"){
    color="black";
}else if(mode==="light"){
    color="white";
}
else if(mode==="blue"){
    color="blue";
}
else{
    color="unknown";
}

console.log("Color is", color); 

// ternary operator - shorthand of if else statement - condition ? expressionIfTrue : expressionIfFalse

let color1=mode==="dark"?"black":mode==="light"?"white":mode==="blue"?"blue":"unknown"; // double ternary operator - condition1 ? expressionIfTrue1 : condition2 ? expressionIfTrue2 : expressionIfFalse2
console.log("Color is", color1);


age>=18?console.log("You are eligible to vote"):console.log("You are not eligible to vote");


// switch statement - used to perform different actions based on different conditions
let day=2;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;
    
    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Unknown day");
}

let grade=85;
switch(true){
    case grade>=90:
        console.log("Grade is A");
        break;
    case grade>=80:
        console.log("Grade is B");
        break;
    case grade>=70:
        console.log("Grade is C");
        break;
    default:
        console.log("Grade is D");
}

let m1=90,m2=80,m3=70,m4=60,m5=50;
let average=(m1+m2+m3+m4+m5)/5;
let percentage;
if(average>=90){
    percentage=(average/100)*100;
    console.log("Grade is A",percentage);
}else if(average>=80){
    percentage=(average/100)*80;
    console.log("Grade is B",percentage);
}else if(average>=70){
    percentage=(average/100)*70;
    console.log("Grade is C",percentage);
}else{
    console.log("Grade is D");
}
console.log  ("helo ");
console.log("gyirf")
console.log("jtrf")