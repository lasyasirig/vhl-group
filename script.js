// ============ VHL GROUP — shared script ============

// 1. Mobile menu toggle
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (toggle) {
  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    toggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
  });
}

// 2. Highlight the current page in the menu
const page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href") === page) a.classList.add("active");
});

// 3. Fade-in sections as you scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 4. Count-up numbers in the stats bar
document.querySelectorAll(".stat-num").forEach((el) => {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || "";
  const run = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      n = Math.min(n + step, target);
      el.textContent = n.toLocaleString("en-IN") + suffix;
      if (n === target) clearInterval(timer);
    }, 25);
    run.disconnect();
  });
  run.observe(el);
});

// 5. Cookie banner (remembers the choice)
const cookie = document.querySelector(".cookie");
let saved = null;
try { saved = localStorage.getItem("vhl-cookies"); } catch (e) {}
if (cookie && !saved) cookie.classList.add("show");
document.querySelectorAll(".cookie button").forEach((btn) => {
  btn.addEventListener("click", () => {
    try { localStorage.setItem("vhl-cookies", btn.dataset.choice); } catch (e) {}
    cookie.classList.remove("show");
  });
});

// 6. Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
