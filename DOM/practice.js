
let btn=document.createElement('button');
btn.style.backgroundColor="red";
btn.style.color='white';
btn.innerText='click me';
document.body.prepend(btn);

let p=document.querySelector('.para');
p.classList.add('newPara');
