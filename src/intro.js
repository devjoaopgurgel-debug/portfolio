// Opening: the site's mark draws itself, the name rises, then the black
// curtain lifts. It is CSS only (transform, opacity and stroke), so phones run
// it without a 3D library. This file only decides when it ends and lets the
// visitor skip it with a click, a tap, Esc, Enter or Space.
window.introReady = true;
document.documentElement.classList.add("js");
const root = document.documentElement;
const intro = document.getElementById("intro");

export const introDone = new Promise((resolve) => {
  if (!intro || !root.classList.contains("intro")) {
    intro?.remove();
    root.classList.remove("intro");
    return resolve();
  }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let done = false;

  function finish() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    removeEventListener("keydown", onKey);
    // Build the page under the opening first, then lift the curtain on a
    // later frame, so the one heavy layout never interrupts the movement.
    intro.classList.add("closing");
    root.classList.remove("intro");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => intro.classList.add("leaving")),
    );
    setTimeout(() => intro.remove(), calm ? 50 : 900);
    resolve();
  }
  function onKey(e) {
    if (["Escape", "Enter", " "].includes(e.key)) finish();
  }
  intro.addEventListener("click", finish);
  addEventListener("keydown", onKey);
  const timer = setTimeout(finish, calm ? 900 : 1500);
});
