// Opening sequence. The 3D scene lives in intro3d.js and is loaded on demand;
// this file handles timing, the name overlay, skipping and fallbacks.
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
  const canvas = intro.querySelector("canvas");
  const count = intro.querySelector(".intro-count");
  const skip = intro.querySelector(".intro-skip");
  const small = innerWidth < 760;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let scene,
    raf,
    startedAt,
    finished = false;

  function reveal() {
    if (intro.classList.contains("leaving")) return;
    intro.classList.add("leaving");
    root.classList.remove("intro");
  }
  function finish() {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    reveal();
    try {
      sessionStorage.setItem("jpg-intro", "1");
    } catch {}
    removeEventListener("keydown", onKey);
    removeEventListener("resize", onResize);
    setTimeout(() => {
      scene?.dispose();
      intro.remove();
    }, 700);
    resolve();
  }
  function onKey(e) {
    if (["Escape", "Enter", " "].includes(e.key)) finish();
  }
  function onResize() {
    scene?.resize();
  }
  skip.onclick = finish;

  // The visitor already waited for a slow page: show the site, not an opening.
  if (performance.now() > 2500 && !/[?&]intro/.test(location.search)) return finish();
  intro.addEventListener("click", (e) => !skip.contains(e.target) && finish());
  addEventListener("keydown", onKey);
  addEventListener("resize", onResize);

  // Timeline shared by the 3D scene and the text-only fallback.
  // ?introAt=3.2 freezes the sequence at that second, for design review.
  const frozen = parseFloat(new URLSearchParams(location.search).get("introAt"));
  function run(duration, pushAt, draw, nameAt) {
    function frame(now) {
      startedAt ??= now;
      const t = frozen >= 0 ? frozen : (now - startedAt) / 1000;
      draw?.(t);
      const progress = Math.min(1, t / Math.min(pushAt, duration - 0.3));
      count.textContent = String(Math.round(progress * 100)).padStart(3, "0");
      intro.style.setProperty("--p", progress);
      intro.classList.toggle("named", t > nameAt);
      intro.classList.toggle("pushing", t > pushAt);
      if (t > pushAt + 0.55) reveal();
      if (t >= duration && !(frozen >= 0)) return finish();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  function textOnly() {
    intro.classList.add("flat");
    run(calm ? 1.8 : 2.0, calm ? 9 : 1.5, null, 0.25);
  }

  // Never hold the visitor for long, even on a slow connection.
  if (!(frozen >= 0)) setTimeout(finish, 4500);

  const gl = (() => {
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      return false;
    }
  })();
  if (!gl || navigator.connection?.saveData) return textOnly();

  // On a slow connection the 3D scene arrives late: go straight to the site.
  let late = false;
  const wait = setTimeout(
    () => {
      if (frozen >= 0) return;
      late = true;
      finish();
    },
    Math.max(400, 2200 - performance.now()),
  );

  Promise.all([
    import("./intro3d.js"),
    document.fonts?.load("500 100px Inter").catch(() => {}),
  ])
    .then(([{ createIntro }]) => {
      clearTimeout(wait);
      if (finished || late) return;
      scene = createIntro(canvas, { small, calm });
      scene.render(0);
      run(
        scene.duration,
        calm ? 9 : scene.pushAt,
        scene.render,
        scene.nameAt,
      );
    })
    .catch(() => {
      clearTimeout(wait);
      if (!late) textOnly();
    });
});
