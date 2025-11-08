// IntersectionObserver to reveal .reveal elements when in view
const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  },{ threshold: 0.15 });
  
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  });
  