const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (!header) return;
  if (window.scrollY > 30) {
    header.style.boxShadow = "0 4px 20px black";
  } else {
    header.style.boxShadow = "none";
  }
});

const targets = document.querySelectorAll(".impact-card, .mini-box, .cta-strip");

targets.forEach((el) => {
  el.classList.add("reveal-item");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

targets.forEach((el) => observer.observe(el));