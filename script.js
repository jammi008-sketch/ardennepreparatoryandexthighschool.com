// ==========================
// COUNTER ANIMATION
// ==========================
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    counter.innerText = "0";

    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;
        const increment = Math.ceil((target - current) / 10); // easing effect

        if(current < target) {
            counter.innerText = current + increment;
            setTimeout(updateCounter, 20); // smooth speed
        } else {
            counter.innerText = target;
        }
    };

    const observer = new IntersectionObserver(entries => {
        if(entries[0].isIntersecting) {
            updateCounter();
            observer.unobserve(counter); // stop observing after animation
        }
    }, { threshold: 0.5 });

    observer.observe(counter);
});

// ==========================
// SMOOTH SCROLL WITH FIXED NAV OFFSET
// ==========================
const navHeight = document.querySelector('nav').offsetHeight; // dynamically get navbar height

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if(targetElement) {
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// ==========================
// INITIALIZE AOS ANIMATIONS
// ==========================
AOS.init({
    duration: 1000, // animation duration in ms
    once: true      // animate only once
});
// DEVOTIONAL FLOATING TAP CLOSE
document.addEventListener("DOMContentLoaded", () => {
    const devotionalTap = document.getElementById('devotional-tap');
    const closeBtn = document.getElementById('close-devotional');

    if (closeBtn && devotionalTap) {
        closeBtn.addEventListener('click', () => {
            devotionalTap.style.display = 'none';
        });
    }
});
// BACK TO TOP BUTTON
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

