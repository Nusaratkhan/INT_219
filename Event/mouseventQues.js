let body = document.body;
let btn = document.querySelector('button');

let mode = 'light';

btn.addEventListener("click", () => {

    if (mode === "dark") {
        body.className = "light";
        mode = "light";
    } 
    else {
        body.className = "dark";
        mode = "dark";
    }

});