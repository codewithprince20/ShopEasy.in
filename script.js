
let slideIndex = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {

    if (index >= slides.length) {
        slideIndex = 0;
    } 
    else if (index < 0) {
        slideIndex = slides.length - 1;
    } 
    else {
        slideIndex = index;
    }

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active");
}

function changeSlide(n) {
    showSlide(slideIndex + n);
}

function currentSlide(n) {
    showSlide(n);
}

// Automatic Slider
setInterval(() => {
    changeSlide(1);
}, 3000);


// Hamburger menu
const hamburger = document.querySelector(".hamburger");
const navLink = document.querySelector(".nav-link");

hamburger?.addEventListener("click", () => {
  const isOpen = navLink.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", isOpen);
  hamburger.innerHTML = isOpen 
    ? '<i class="fa-solid fa-xmark"></i>' 
    : '<i class="fa-solid fa-bars"></i>';
});


let endDate = new Date("December 16, 2026 23:59:59").getTime();

let countdown = setInterval(function () {

    let now = new Date().getTime();
    let distance = endDate - now;

    if (distance <= 0) {
        clearInterval(countdown);
        document.querySelector(".countdown").innerHTML = "OFFER EXPIRED!";
        return;
    }

    document.getElementById("days").innerText =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerText =
        Math.floor((distance / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").innerText =
        Math.floor((distance / (1000 * 60)) % 60);

    document.getElementById("seconds").innerText =
        Math.floor((distance / 1000) % 60);

}, 1000);
