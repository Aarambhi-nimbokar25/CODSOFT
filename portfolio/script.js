/* Typing Animation */
const roles = [
    "Software Engineer",
    "Problem Solver",
    "DSA Enthusiast",
    "Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
const typing = document.querySelector(".typing");

function type() {
    if (charIndex < roles[roleIndex].length) {
        typing.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 120);
    } else {
        setTimeout(erase, 1500);
    }
}

function erase() {
    if (charIndex > 0) {
        typing.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 80);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 500);
    }
}

type();

/* Smooth Scroll */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(anchor.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

/* Reveal on Scroll */
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});
