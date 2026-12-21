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

// Screens of the launch page, shown in the lightbox.
const shots = [
  [new URL("./images/launch-1.webp", import.meta.url).href, "Abertura"],
  [new URL("./images/launch-2.webp", import.meta.url).href, "O problema"],
  [new URL("./images/launch-3.webp", import.meta.url).href, "A solução"],
];
const dialog = $("dialog");
let index = 0;
function view(i) {
  index = (i + shots.length) % shots.length;
  const [src, title] = shots[index];
  $("dialog img").src = src;
  $("dialog img").alt = "Página de lançamento: " + title;
  $("#title").textContent = `${title} · ${index + 1}/${shots.length}`;
}
document.querySelectorAll(".zoom").forEach((button) => {
  button.onclick = () => {
    view(0);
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

// Interactive projects open over the page; without JS the links still work.
// The frame is created on open and removed on close, so nothing keeps running.
const demo = $(".demo");
function openDemo(url, title) {
  demo.querySelector("iframe")?.remove();
  const frame = document.createElement("iframe");
  frame.title = title;
  frame.src = url;
  demo.append(frame);
  demo.showModal();
}
document.querySelectorAll("[data-demo], a.try").forEach((el) => {
  el.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const title = el.closest("article").querySelector("h3").textContent;
    openDemo(el.dataset.demo || el.href, title);
  });
});
demo.onclose = () => demo.querySelector("iframe")?.remove();
$(".demo button").onclick = () => demo.close();
demo.onclick = (e) => {
  if (e.target === demo) demo.close();
};

// The menu marks the section being read.
const spy = new IntersectionObserver(
  (entries) => {
    for (const e of entries)
      nav
        .querySelector(`[href="#${e.target.id}"]`)
        ?.toggleAttribute("data-here", e.isIntersecting);
  },
  { rootMargin: "-45% 0px -54% 0px" },
);
document.querySelectorAll("section[id], footer[id]").forEach((s) => spy.observe(s));

// Header gains a backdrop once the page scrolls; the portrait opens like a
// shutter while its section is pinned.
const header = $("header");
const meet = $(".meet");
const still = matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;
function onScroll() {
  ticking = false;
  header.classList.toggle("scrolled", scrollY > 40);
  const box = meet.getBoundingClientRect();
  const raw = (innerHeight * 0.55 - box.top) / (box.height - innerHeight * 0.45);
  const p = still.matches ? 1 : Math.min(1, Math.max(0, raw / 0.85));
  meet.style.setProperty("--o", (1 - Math.pow(1 - p, 2)).toFixed(4));
}
addEventListener("resize", onScroll);
addEventListener(
  "scroll",
  () => {
    if (!ticking) requestAnimationFrame(onScroll);
    ticking = true;
  },
  { passive: true },
);
onScroll();
