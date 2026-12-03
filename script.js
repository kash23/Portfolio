document.documentElement.classList.add("js");

const CONTACT_EMAIL = "akash.akey00@gmail.com";
const linkedIn = "https://www.linkedin.com/in/akash-c-41a19b215/";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const portrait = document.querySelector("#portrait");
if (portrait) {
  portrait.addEventListener("load", () => {
    portrait.hidden = false;
    portrait.alt = "Akash";
  });
  portrait.src = "images/photo.jpg";
}

const progress = document.querySelector(".scroll-progress");
const nav = document.querySelector(".site-nav");

const onScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  if (progress) progress.style.transform = `scaleX(${ratio})`;
  nav.classList.toggle("scrolled", window.scrollY > 8);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const reveals = document.querySelectorAll(".reveal");
if (reduceMotion) {
  reveals.forEach((item) => item.classList.add("in"));
} else if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      seen.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
  reveals.forEach((item) => seen.observe(item));
} else {
  reveals.forEach((item) => item.classList.add("in"));
}

const sectionLinks = [...document.querySelectorAll("[data-section]")];
const sections = sectionLinks
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const current = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === entry.target.id);
      });
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  sections.forEach((section) => current.observe(section));
}

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  if (CONTACT_EMAIL) {
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Project inquiry from " + name)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app should open with this note.";
    return;
  }

  status.textContent = "LinkedIn is open. That is the fastest way to reach Akash until an email is added here.";
  window.open(linkedIn, "_blank", "noopener");
});

document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => {
    const collapse = document.querySelector("#nav");
    if (collapse.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    }
  });
});
