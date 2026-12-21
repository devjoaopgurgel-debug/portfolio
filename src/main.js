import { introDone } from "./intro.js";
import "./ambience.js";
import "./scene.js";
const $ = (s) => document.querySelector(s);
const menu = $("#menu"),
  nav = $("#links");
function toggle(open) {
  menu.setAttribute("aria-expanded", open);
  nav.classList.toggle("open", open);
}
menu.onclick = () => toggle(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("focusin", (e) => {
  if (!menu.contains(e.target) && !nav.contains(e.target)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});

const cards = [...document.querySelectorAll(".gallery article")];
const dialog = $("dialog");
let index = 0;
function view(i) {
  index = (i + cards.length) % cards.length;
  const item = cards[index],
    image = item.querySelector("img");
  $("dialog img").src = image.src;
  $("dialog img").alt = image.alt;
  $("#title").textContent = item.querySelector("h3").textContent;
}
cards.forEach((card, i) => {
  card.querySelector("button").onclick = () => {
    view(i);
    dialog.showModal();
  };
});
$("#prev").onclick = () => view(index - 1);
$("#next").onclick = () => view(index + 1);
$("dialog button").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
dialog.onkeydown = (e) => {
  if (e.key === "ArrowLeft") view(index - 1);
  if (e.key === "ArrowRight") view(index + 1);
};
let start;
dialog.ontouchstart = (e) => {
  start = e.touches[0].clientX;
};
dialog.ontouchend = (e) => {
  const dx = e.changedTouches[0].clientX - start;
  if (Math.abs(dx) > 60) view(index - Math.sign(dx));
};

const share = $("#share");
share.onclick = async () => {
  const url = $("link[rel=canonical]").href;
  try {
    if (navigator.share)
      return await navigator.share({ title: document.title, url });
    await navigator.clipboard.writeText(url);
    share.textContent = "Link copiado";
    setTimeout(() => (share.textContent = "Compartilhar"), 2300);
  } catch (e) {
    if (e.name !== "AbortError")
      window.prompt("Copie o link do portfólio", url);
  }
};

// Reveal blocks as they enter the viewport.
const reveals = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("shown");
          io.unobserve(e.target);
        }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  introDone.then(() => reveals.forEach((el) => io.observe(el)));
} else reveals.forEach((el) => el.classList.add("shown"));

// Header gains a backdrop once the page scrolls; photos drift with depth.
const header = $("header");
const photos = [...document.querySelectorAll(".photo")];
const still = matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;
function onScroll() {
  ticking = false;
  header.classList.toggle("scrolled", scrollY > 40);
  if (still.matches || innerWidth < 900)
    return photos.forEach((el) => el.style.removeProperty("--shift"));
  for (const [i, el] of photos.entries()) {
    const box = el.getBoundingClientRect();
    const mid = (box.top + box.height / 2 - innerHeight / 2) / innerHeight;
    el.style.setProperty("--shift", (mid * (i ? -50 : 12)).toFixed(1) + "px");
  }
}
addEventListener(
  "scroll",
  () => {
    if (!ticking) requestAnimationFrame(onScroll);
    ticking = true;
  },
  { passive: true },
);
onScroll();
