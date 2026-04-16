// how my event will propogate in my DOMtree
//3 phases 1.Bubbling phase(.addEventListener(click,(),false))
//  2.capturing phase(tricking) 
// 3.target phase: Event reaches the actual element that was clicked

//Event bubbling phase:Event moves up through parent elements (i.e.bubbling up);
//Event capaturing(or trickling phase:)Events travels from top to bottom
// 3.target phase: Event reaches the actual element that was clicked


//Bubbling phase-> third para is false
// document.getElementById("grandparent").addEventListener("click", () => {
//     console.log("GrandParent Clicked");
// });

// document.getElementById("parent").addEventListener("click", () => {
//     console.log("parent Clicked");
// },false);

// document.getElementById("child").addEventListener("click", (event) => {
//     console.log("Child Clicked");
//    // event.stopPropagation();
//     //stop-i don't want other events to propogate (use in child becoz event goes upward);

// });

//capturinng phage  third para- is true for capturing

// document.getElementById("grandparent").addEventListener("click", () => {
//     console.log("Grandparent Clicked");
//    event.stopPropagation();
// }, true);

// document.getElementById("parent").addEventListener("click", () => {
//     console.log("Parent Clicked");
//   //  event.stopPropagation();
// }, true);

// document.getElementById("child").addEventListener("click", (event) => {
//     console.log("Child Clicked");
//    //event.stopPropagation(); // stops further propagation
// }, true);

// flow of event propogation ->capturing ->target(jo click kiya hai wo target hai)->Bubbling

document.getElementById("grandparent").addEventListener("click", () => {
  console.log("Grandparent");
},true);//capturing-start from top when capturing come in picture

document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent");
},false); //Bubbling 

document.getElementById("child").addEventListener("click", () => {
  console.log("Child");
},true); //capturing 


