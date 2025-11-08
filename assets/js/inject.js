// Lightweight HTML partials injection for header/footer (no build step)
document.addEventListener("DOMContentLoaded", () => {
    const includes = document.querySelectorAll("[data-include]");
    includes.forEach(async el => {
      try {
        const file = el.getAttribute("data-include");
        const res = await fetch(file);
        el.outerHTML = await res.text();
        if (file.includes("header.html")) highlightActiveNav();
      } catch (e) { console.warn("Include failed:", e); }
    });
  });
  
  function highlightActiveNav(){
    const path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll('nav a[href]').forEach(a => {
      const href = a.getAttribute("href");
      if (href === path) a.setAttribute("aria-current", "page");
    });
  }
  