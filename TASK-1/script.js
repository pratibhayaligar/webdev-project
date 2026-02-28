const navbar = document.getElementById("navbar");
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Scroll Navbar Color Change
window.addEventListener("scroll",()=>{
    if(window.scrollY>50){
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }
});

// Mobile Menu Toggle
toggle.addEventListener("click",()=>{
    navLinks.classList.toggle("active");
});