
// let images = document.querySelectorAll(".item img");
// let modal = document.getElementById("imageModal");
// let modalImg = document.getElementById("modalImg");
// let close = document.getElementById("close");

// images.forEach(img => {
//     img.onclick = function(){
//         modal.style.display = "block";
//         modalImg.src = this.src;
//     }
// });

// close.onclick = function(){
//     modal.style.display = "none";
// }

document.getElementById("img1").onclick=function(){
document.getElementById("big").src=this.src;
document.getElementById("big").style.display="block";
} 