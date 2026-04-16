// JS event handling  priority is given to js event handling

let btn1=document.querySelector("#btn1");
btn1.ondbclick=()=>{
    console.log("btn1 was clicked");
    let a=28;
    console.log(a);
};

let div=document.querySelector("div")
div.onmouseover=()=>{
    console.log("you are inside div")
};

//if we have done inline event handling as well as js event both together ,then priority is also given to js


//if we have used any event suppose onclick event used once,then you cannot use it again
//if you use that again the new one will overwrite

btn2.onclick=(evt)=>{
    console.log(evt);
    console.log(evt.type)
    console.log(evt.target);
    console.log(e.clientX,e.clientY);
}