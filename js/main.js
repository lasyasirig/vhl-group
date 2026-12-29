// EDIT YOUR DETAILS HERE. The menu, footer and contact page all use them.
const SITE = {
  name: "VHL Group",
  phone: "+91 00000 00000",
  email: "hello@example.com",
  address: "Your office address, City",
  formKey: "", // free access key from web3forms.com
  whatsapp: "910000000000" // country code + number, digits only
};

const PAGES = [["index.html","Home"],["portfolio.html","Portfolio"],["services.html","Services"],
               ["about.html","About Us"],["contact.html","Contact Us"]];
const here = location.pathname.split("/").pop() || "index.html";
const links = PAGES.map(([u,t]) => `<a href="${u}"${u===here?' aria-current="page"':''}>${t}</a>`).join("");

document.getElementById("site-header").innerHTML =
  `<a class="logo" href="index.html"><img src="images/favicon.svg" alt="">${SITE.name}</a><nav class="dock" aria-label="Main">${links}</nav>`;
document.getElementById("site-footer").innerHTML =
  `<div class="cols"><p>${SITE.address}<br>${SITE.phone}<br>${SITE.email}</p><nav>${links}</nav></div>
   <div class="wordmark" aria-hidden="true">${SITE.name}</div>
   <p class="small">&copy; ${new Date().getFullYear()} ${SITE.name}</p>`;

const details = document.getElementById("contact-details");
if (details) details.innerHTML =
  `<li><a href="tel:${SITE.phone.replace(/\s/g,"")}">${SITE.phone}</a></li>
   <li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li>${SITE.address}</li>`;

// WhatsApp button on every page
const wa = text => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
document.body.insertAdjacentHTML("beforeend",
  `<a class="whatsapp" href="${wa("Hello " + SITE.name + ", I would like to discuss a project.")}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.3A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8c-1 1-.6 3 1.5 5s4 2.600 5 1.500l.3-1.200-2.100-1-.9 1c-1.200-.5-2.200-1.500-2.700-2.700l1-.9-1-2.100z" fill="currentColor"/></svg>
  </a>`);

// Project cards, built from js/projects.js
const cap = s => s[0].toUpperCase() + s.slice(1);
document.querySelectorAll("[data-projects]").forEach(grid => {
  const limit = Number(grid.dataset.projects) || PROJECTS.length;
  grid.innerHTML = PROJECTS.slice(0, limit).map(p =>
    `<a class="card reveal" data-cat="${p.type}" href="project.html?id=${p.id}">
       <span class="shot"><img src="images/${p.photos[0]}" alt="${p.name}" loading="lazy"><span class="view" aria-hidden="true">View project &rarr;</span></span>
       <h3>${p.name}</h3><p>${cap(p.type)} &middot; ${p.location} &middot; ${p.year}</p>
     </a>`).join("");
});

// Project detail page: project.html?id=...
const detail = document.getElementById("project");
if (detail) {
  const id = new URLSearchParams(location.search).get("id");
  const i = PROJECTS.findIndex(p => p.id === id);
  if (i < 0) {
    detail.innerHTML = `<section class="section top"><h1>Project not found</h1><a class="pill" href="portfolio.html">See all projects &rarr;</a></section>`;
  } else {
    const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length];
    document.title = `${p.name} | ${SITE.name}`;
    const facts = [["Type",cap(p.type)],["Location",p.location],["Year",p.year],["Area",p.area],["Status",p.status]];
    detail.innerHTML =
      `<section class="hero" style="--img:url('../images/${p.photos[0]}')"><div class="hero-text"><h1>${p.name}</h1></div></section>
       <section class="section">
         <dl class="facts">${facts.map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
         <p class="summary">${p.summary}</p>
         <a class="pill solid" href="${wa("Hello, I am interested in a project like " + p.name + ".")}" target="_blank" rel="noopener">Ask about this on WhatsApp &rarr;</a>
       </section>
       <section class="section dark">
         <p class="label">/ Gallery</p>
         <div class="grid">${p.photos.map((f,n) => `<a class="reveal" data-lightbox href="images/${f}"><img src="images/${f}" alt="${p.name}, photo ${n+1}" loading="lazy"></a>`).join("")}</div>
         <a class="pill" href="portfolio.html">&larr; All projects</a>
         <a class="pill" href="project.html?id=${next.id}">Next: ${next.name} &rarr;</a>
       </section>`;
  }
}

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

// Divider lines draw themselves when they come into view
const lines = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("drawn"); lines.unobserve(e.target); }
}), {threshold:0.2});
document.querySelectorAll(".service,.facts div,.steps li,.value,.stats").forEach(el => {
  el.classList.add("line"); lines.observe(el);
});

// Lightbox: gallery photos open full screen
const shots = [...document.querySelectorAll("[data-lightbox]")];
if (shots.length) {
  document.body.insertAdjacentHTML("beforeend",
    `<dialog class="lightbox" aria-label="Photo viewer">
       <img alt="">
       <button class="lb-close" aria-label="Close">&times;</button>
       <button class="lb-prev" aria-label="Previous photo">&larr;</button>
       <button class="lb-next" aria-label="Next photo">&rarr;</button>
     </dialog>`);
  const box = document.querySelector(".lightbox"), big = box.querySelector("img");
  let current = 0;
  const show = n => {
    current = (n + shots.length) % shots.length;
    big.src = shots[current].href;
    big.alt = shots[current].querySelector("img").alt;
  };
  shots.forEach((a,n) => a.addEventListener("click", e => { e.preventDefault(); show(n); box.showModal(); }));
  box.querySelector(".lb-close").onclick = () => box.close();
  box.querySelector(".lb-prev").onclick = () => show(current - 1);
  box.querySelector(".lb-next").onclick = () => show(current + 1);
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

// Project map (OpenStreetMap, no key needed). Pins come from js/projects.js
document.querySelectorAll("[data-map]").forEach(box => {
  if (typeof L === "undefined") { box.hidden = true; return; }
  const map = L.map(box, {scrollWheelZoom:false, dragging:!L.Browser.mobile}).setView([12.9716, 77.5946], 10);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  const icon = L.divIcon({className:"pin", iconSize:[22,22], iconAnchor:[11,26], popupAnchor:[0,-24]});
  const layer = L.layerGroup().addTo(map);
  const show = type => {
    layer.clearLayers();
    const list = PROJECTS.filter(p => p.lat && p.lng && (type === "all" || p.type === type));
    list.forEach(p => L.marker([p.lat, p.lng], {icon, title:p.name, alt:p.name})
      .bindPopup(`<strong>${p.name}</strong><br>${p.location}<br><a href="project.html?id=${p.id}">View project &rarr;</a>`)
      .addTo(layer));
    if (list.length) map.fitBounds(list.map(p => [p.lat, p.lng]), {padding:[50,50], maxZoom:12});
  };
  show("all");
  document.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", () => show(b.dataset.filter)));
});
