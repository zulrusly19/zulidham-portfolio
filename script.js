const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const header = document.querySelector(".site-header");
const onScrollChrome = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};
onScrollChrome();
window.addEventListener("scroll", onScrollChrome, { passive: true });

const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    });
  });
}

function splitScrollWords() {
  document.querySelectorAll(".scroll-words").forEach((el) => {
    if (el.dataset.split === "1") return;
    const text = el.textContent.replace(/\s+/g, " ").trim();
    el.setAttribute("aria-label", text);
    el.innerHTML = text
      .split(" ")
      .map((word) => `<span class="scroll-word">${word}</span>`)
      .join(" ");
    el.dataset.split = "1";
  });
}

function paintScrollWords() {
  const vh = window.innerHeight || 1;
  document.querySelectorAll(".scroll-words").forEach((el) => {
    const words = el.querySelectorAll(".scroll-word");
    if (!words.length) return;

    const rect = el.getBoundingClientRect();
    const start = vh * 0.88;
    const end = vh * 0.28;
    let progress = (start - rect.top) / (start - end);
    progress = Math.min(1, Math.max(0, progress));

    words.forEach((word, i) => {
      const local = progress * words.length - i;
      const t = Math.min(1, Math.max(0, local));
      const alpha = 0.2 + t * 0.8;
      word.style.color = `rgba(244, 244, 244, ${alpha})`;
    });
  });
}

splitScrollWords();
paintScrollWords();

let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      paintScrollWords();
      ticking = false;
    });
  },
  { passive: true }
);
window.addEventListener("resize", paintScrollWords);

const reveals = document.querySelectorAll(".reveal");
const caseRows = document.querySelectorAll(".case-row");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  reveals.forEach((el) => observer.observe(el));

  const rowObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          rowObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
  );
  caseRows.forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.05}s`;
    rowObserver.observe(el);
  });
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
  caseRows.forEach((el) => el.classList.add("is-in"));
}
