const menuBtn = document.querySelector(".menu-btn");
const sidebar = document.getElementById("sidebar");
const container = document.querySelector(".container");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    container.classList.toggle("active");
});
// ================= TYPING EFFECT =================
const text = "Selamat Datang di Website Saya!";
const typing = document.getElementById("typing");

let i = 0;

function typeEffect(){
    if(i < text.length){
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 80);
    }
}

typeEffect();