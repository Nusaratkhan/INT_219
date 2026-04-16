//DOM is Document Object Model tells how html elements are arrenged in a tree structure and how we can access and manipulate them using JavaScript.

//const { Children } = require("react");

//Window is a global object 
window//
//window.log(window.document)//show html structure(DOM tree)
console.log(document.head)//to access the head element of the document
console.log(document.body)

console.dir(document.body.style.backgroundColor="red");//dynamica 

let heading1=document.getElementById('heading');
console.dir(heading1);

//if we use anyother id it will show error give null
let heading2=document.getElementById('id_67');
console.dir(heading2);

//selecting an element by its class name-> returns an html collection

let headings=document.getElementsByClassName("heading-class");
console.dir(headings);
console.log(headings)



//Get element by tag
//if tag does not define or exist it will return an empty HTML collection
let heading3=document.getElementsByTagName("p")

//query selector ->returns the first element that matcj=hes a specified
let firstclass=document.querySelector("p"); //1st p element will be by tag
console.dir(firstclass);

let firstcla=document.querySelector("u"); //if not exist then give NULL
console.dir(firstcla);



let firstclass1=document.querySelector(".heading-class"); //1st p element will be by class
console.dir(firstclass1);



let firstid=document.querySelector('#heading');//element with id "heading" 
console.dir(firstid);

//Query selector ALL-> returns a static Nodelist all elements that 

let allele=document.querySelectorAll("p");
console.dir(allele);

//if element doesnot exist, it will return an empty NodeList

let allclasses=document.querySelectorAll(".heading-class"); //by class
console.dir(allclasses);

//Properties ->
//1) tagName:return stag for elements nodes

firstclass

firstclass.tagName;

//2)innerText: returns the text content of the element and all its chara

console.dir(document.body.firstChild);//by default  1st child is text //bodynode 1st child is text node not the others 3(tect,element,)
console.dir(document.querySelector("div"));//
console.dir(document.querySelector("div"),Children);