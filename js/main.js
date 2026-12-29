// EDIT YOUR DETAILS HERE. The menu, footer and contact page all use them.
const SITE = {
  name: "VHL Group",
  phone: "+91 00000 00000",
  email: "hello@example.com",
  address: "Your office address, City",
  formKey: "" // free access key from web3forms.com
};

const PAGES = [["index.html","Home"],["portfolio.html","Portfolio"],["services.html","Services"],
               ["about.html","About Us"],["contact.html","Contact Us"]];
const here = location.pathname.split("/").pop() || "index.html";
const links = PAGES.map(([u,t]) => `<a href="${u}"${u===here?' aria-current="page"':''}>${t}</a>`).join("");

document.getElementById("site-header").innerHTML =
  `<a class="logo" href="index.html">${SITE.name}</a><nav class="dock" aria-label="Main">${links}</nav>`;
document.getElementById("site-footer").innerHTML =
  `<div class="cols"><p>${SITE.address}<br>${SITE.phone}<br>${SITE.email}</p><nav>${links}</nav></div>
   <div class="wordmark" aria-hidden="true">${SITE.name}</div>
   <p class="small">&copy; ${new Date().getFullYear()} ${SITE.name}</p>`;

const details = document.getElementById("contact-details");
if (details) details.innerHTML =
  `<li><a href="tel:${SITE.phone.replace(/\s/g,"")}">${SITE.phone}</a></li>
   <li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li>${SITE.address}</li>`;

// Words light up one by one as you scroll
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const blocks = [...document.querySelectorAll("[data-words]")];
blocks.forEach(p => p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(" "));
function light() {
  blocks.forEach(p => {
    const done = calm ? 1 : (innerHeight * 0.9 - p.getBoundingClientRect().top) / (innerHeight * 0.55);
    const spans = p.querySelectorAll("span");
    spans.forEach((s,i) => s.classList.toggle("on", i < done * spans.length));
  });
  document.body.classList.toggle("scrolled", scrollY > 60);
}
addEventListener("scroll", light, {passive:true});
light();

// Fade sections in, and count numbers up
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
}), {threshold:0.15});
document.querySelectorAll(".reveal").forEach(el => seen.observe(el));

const counter = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  counter.unobserve(e.target);
  const end = Number(e.target.dataset.count), start = performance.now();
  (function tick(now) {
    const t = Math.min(1, Math.max(0, (now - start) / 1200));
    e.target.textContent = Math.round(end * t).toLocaleString("en-IN");
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}));
document.querySelectorAll("[data-count]").forEach(el => counter.observe(el));

// Portfolio filter buttons
document.querySelectorAll("[data-filter]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("solid", b === btn));
  document.querySelectorAll(".card").forEach(c =>
    c.hidden = btn.dataset.filter !== "all" && c.dataset.cat !== btn.dataset.filter);
}));

// Contact form: uses Web3Forms if a key is set, otherwise opens the visitor's email app
const form = document.getElementById("contact-form");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const status = document.getElementById("form-status");
  const data = new FormData(form);
  if (!SITE.formKey) {
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\n\n${data.get("message")}`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app…";
    return;
  }
  data.append("access_key", SITE.formKey);
  status.textContent = "Sending…";
  try {
    const res = await fetch("https://api.web3forms.com/submit", {method:"POST", body:data});
    const out = await res.json();
    if (!out.success) throw new Error();
    form.reset();
    status.textContent = "Thank you. We will be in touch.";
  } catch {
    status.textContent = "Could not send. Please call or email us instead.";
  }
});
