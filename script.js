// Typing Animation
document.addEventListener("DOMContentLoaded", () => {
    const nameElement = document.querySelector(".sec-1-2 h1");
    const text = "Sri Hansika :)";
    let i = 0;

    function typing() {
        if (i < text.length) {
            nameElement.textContent += text.charAt(i);
            i++;
            setTimeout(typing, 150);
        }
    }

    nameElement.textContent = "";
    typing();
});

// Hamburger Menu Toggle
const hamburger = document.querySelector(".hamburger");
const menu_bar = document.querySelector(".navbar-menu .menu-bar");

hamburger.addEventListener("click", () => {
    menu_bar.classList.toggle("show");
});

const progressBars = document.querySelectorAll('.progress');
window.addEventListener('scroll', () => {
  const triggerPoint = window.innerHeight / 5 * 4;
  progressBars.forEach(bar => {
    const barTop = bar.getBoundingClientRect().top;
    if(barTop < triggerPoint) {
      bar.style.width = bar.getAttribute('data-width');
    }
  });
});
