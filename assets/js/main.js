// Mobile menu + sticky behaviour
document.addEventListener("click", e => {
    const toggle = e.target.closest(".nav__toggle");
    if (!toggle) return;
    const links = document.querySelector(".nav__links");
    links?.classList.toggle("open");
  });
  