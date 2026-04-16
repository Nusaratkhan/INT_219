var a=5;
var b=4;
console.log(a+b);

let x=10;
let y="20";
console.log("x==y", x==y);//false
console.log("x===y", x===y);//false
console.log("x!=y", x!=y);//true
console.log("x!==y", x!==y);//true

let x1=10;
let y1=10;
console.log("x1==y1", x1>y1);
console.log("x1==y1", x1<y1);

console.log("x1==y1", x1>=y1);
console.log("x1==y1", x1<=y1);

let cond1=x2>y2;
let cond2=x2===6;

console.log("x1||y1", cond1 || cond2);//true
console.log("x1&&y1", cond1 && cond2);//false
console.log("x1!y1", !(x1<y1));