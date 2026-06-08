document.getElementById("menu-toggle").addEventListener("click", function () {
  document.querySelector(".nav-links").classList.toggle("active");
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Testimonial Slider
let testimonials = document.querySelectorAll(".testimonial");
let index = 0;

function showTestimonial(i) {
  testimonials.forEach((t) => t.classList.remove("active"));
  testimonials[i].classList.add("active");
}

function nextTestimonial() {
  index++;
  if (index >= testimonials.length) index = 0;
  showTestimonial(index);
}

function prevTestimonial() {
  index--;
  if (index < 0) index = testimonials.length - 1;
  showTestimonial(index);
}

setInterval(nextTestimonial, 5000);

// Counter Animation
let counters = document.querySelectorAll(".counter");
let speed = 200;

counters.forEach((counter) => {
  let updateCount = () => {
    let target = +counter.getAttribute("data-target");
    let count = +counter.innerText;
    let increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCount();
});
