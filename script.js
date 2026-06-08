// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const buttons = document.querySelectorAll(".view-btn");
const modal = document.getElementById("projectModal");

const title = document.getElementById("modal-title");
const description = document.getElementById("modal-description");
const tags = document.getElementById("modal-tags");
const link = document.getElementById("modal-link");

const closeBtn = document.querySelector(".close-btn");

const skillBars = document.querySelectorAll(".skill-progress");

window.addEventListener("scroll", () => {
  skillBars.forEach((bar) => {
    const rect = bar.getBoundingClientRect();

    if (rect.top < window.innerHeight - 50) {
      bar.style.width = bar.getAttribute("data-width");
    }
  });
});
