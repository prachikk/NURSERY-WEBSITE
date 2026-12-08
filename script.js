// 1. Menu button for small screens: show or hide the links

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", open);
});

// 2. Highlight the clicked link and close the menu on phones

const navItems = document.querySelectorAll(".nav-links a");

for (const link of navItems) {
    link.addEventListener("click", function (e) {
        for (const other of navItems) {
            other.classList.remove("active");
        }
        e.currentTarget.classList.add("active");
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
}

// 3. Fade in the top text after the page loads


const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroText = document.querySelector(".intro-inner");

if (heroText) {
    setTimeout(function () {
        heroText.classList.add("show");
    }, reduceMotion ? 0 : 200);
}

// 4. Show the cards one after another

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

cards.forEach(function (card) {
    observer.observe(card);
});

// 5. Plant filter buttons (Plants section)


const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function (e) {
        const choice = e.currentTarget.dataset.filter;

        filterButtons.forEach(function (b) {
            b.classList.remove("active");
        });
        e.currentTarget.classList.add("active");

        cards.forEach(function (card) {
            const match = choice === "all" || card.dataset.category === choice;
            card.classList.toggle("hidden", !match);
        });
    });
});



// 6. Gallery slider: arrows, keyboard and swipe


const slides = document.querySelectorAll(".slides .slide");
const slideCount = document.querySelector("#slide-count");
const slider = document.querySelector("#slider");
let current = 0;

function showSlide(n) {
    slides[current].classList.remove("active");
    current = (n + slides.length) % slides.length;   // loops from last back to first
    slides[current].classList.add("active");
    slideCount.textContent = (current + 1) + " / " + slides.length;
}

document.querySelector("#slide-prev").addEventListener("click", function () { showSlide(current - 1); });
document.querySelector("#slide-next").addEventListener("click", function () { showSlide(current + 1); });

// Left / right arrow keys when the slider buttons are focused

slider.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") showSlide(current - 1);
    if (e.key === "ArrowRight") showSlide(current + 1);
});

// Swipe on phones

let touchStartX = 0;
slider.addEventListener("touchstart", function (e) { touchStartX = e.touches[0].clientX; });
slider.addEventListener("touchend", function (e) {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 50) showSlide(current - 1);
    if (diff < -50) showSlide(current + 1);
});

// 7. Map: expand to full screen, close with ✕ or Esc

const mapBox = document.querySelector("#map-box");
const mapExpand = document.querySelector("#map-expand");
const mapClose = document.querySelector("#map-close");

function openMap() {
    mapBox.classList.add("expanded");
    mapExpand.hidden = true;
    mapClose.hidden = false;
    mapExpand.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function closeMap() {
    mapBox.classList.remove("expanded");
    mapExpand.hidden = false;
    mapClose.hidden = true;
    mapExpand.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

if (mapBox && mapExpand && mapClose) {
    mapExpand.addEventListener("click", openMap);
    mapClose.addEventListener("click", closeMap);
}

// Esc closes the full-screen map

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mapBox.classList.contains("expanded")) {
        closeMap();
    }
});