// NAVBAR ANIMATION
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    
    // Agar user 100px se zyada niche scroll kare toh 'shrunk' class laga do
    if (window.scrollY > 100) {
        header.classList.add("shrunk");
    } else {
        header.classList.remove("shrunk");
    }
});

// HOVER LINK K LIYE

window.addEventListener("scroll", () => {
  // Ab hum 'div' dhoond rahe hain jin ke paas ID hai
  const sections = document.querySelectorAll("div[id], section[id]");
  const navLinks = document.querySelectorAll(".navbar a");
  
  let currentId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    // Agar scroll position section ke qareeb pohnchi
    if (pageYOffset >= sectionTop - 250) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    // Link ke href se '#' hata kar ID se match karo
    const linkHref = link.getAttribute("href").replace("#", "");
    if (linkHref === currentId) {
      link.classList.add("active");
    }
  });
});

// CATALOG SLIDER

const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".catalog-next-btn");
const prevBtn = document.querySelector(".catalog-prev-btn");

let current = 0;

// Page load hote hi pehli image dikhao
if(slides.length > 0) {
    slides[0].classList.add("active");
}

function changeSlide(direction) {
    // Current wali se active class hatao
    slides[current].classList.remove("active");

    if (direction === 'next') {
        current = (current + 1) % slides.length;
    } else {
        current = (current - 1 + slides.length) % slides.length;
    }

    // Nayi image par active class lagao
    slides[current].classList.add("active");
}

// Buttons ko connect karo
nextBtn.onclick = () => changeSlide('next');
prevBtn.onclick = () => changeSlide('prev');

// SCROLL ANIMATION

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Element nazar aate hi '.show' class add kar do
            entry.target.classList.add('show');
            
            // Agar chahte ho ke animation baar baar na ho, to ye line rehne do
            animationObserver.unobserve(entry.target);
        }
    });
}, { 
    threshold: 0.2 // Jab element 20% nazar aaye tab animation shuru ho
});

// Saare elements ko select karo jin par animation classes hain
const elementsToAnimate = document.querySelectorAll('.slide-right, .scale-up-1, .scale-up-ver, .scale-up-hor');

// Har element ko observe karna shuru karo
elementsToAnimate.forEach((el) => {
    animationObserver.observe(el);
});