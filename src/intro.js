// Opening sequence: a cloud of silver particles orbits in depth, converges into
// the full name, then the camera pushes through it and the page is revealed.
const root = document.documentElement;
const intro = document.getElementById("intro");

export const introDone = new Promise((resolve) => {
  if (!intro || !root.classList.contains("intro")) {
    intro?.remove();
    root.classList.remove("intro");
    return resolve();
  }
  const canvas = intro.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const count = intro.querySelector(".intro-count");
  const skip = intro.querySelector(".intro-skip");
  const small = innerWidth < 700;
  const DUR = { gather: 1900, hold: 900, push: 750 };
  const total = DUR.gather + DUR.hold + DUR.push;
  let w,
    h,
    dpr,
    points,
    raf,
    start,
    finished = false;

  const sans = (px) => `500 ${px}px Inter, Arial, sans-serif`;
  const serif = (px) => `italic 400 ${px * 1.22}px Instrument, Georgia, serif`;

  function targets() {
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const o = off.getContext("2d");
    // Same pairing as the hero: grotesk first name, italic serif surname.
    const lines = small
      ? [[["João Pedro", sans]], [["Gurgel", serif]]]
      : [
          [
            ["João Pedro ", sans],
            ["Gurgel", serif],
          ],
        ];
    const width = (line, px) =>
      line.reduce(
        (sum, [text, font]) => (
          (o.font = font(px)),
          sum + o.measureText(text).width
        ),
        0,
      );
    let size = small ? w * 0.2 : Math.min(w * 0.1, 170);
    const widest = Math.max(...lines.map((l) => width(l, size)));
    if (widest > w * 0.86) size *= (w * 0.86) / widest;
    o.textBaseline = "middle";
    o.fillStyle = "#fff";
    const lh = size * 1.05;
    lines.forEach((line, i) => {
      let x = w / 2 - width(line, size) / 2;
      const y = h / 2 + (i - (lines.length - 1) / 2) * lh - h * 0.03;
      for (const [text, font] of line) {
        o.font = font(size);
        o.fillText(text, x, y);
        x += o.measureText(text).width;
      }
    });
    const data = o.getImageData(0, 0, w, h).data;
    const out = [];
    const gap = Math.max(2, Math.round(size / (small ? 30 : 42)));
    for (let y = 0; y < h; y += gap)
      for (let x = 0; x < w; x += gap)
        if (data[(y * w + x) * 4 + 3] > 120) out.push([x, y]);
    return { out, gap };
  }

  function setup() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { out, gap } = targets();
    const max = small ? 2600 : 5200;
    const step = Math.max(1, out.length / max);
    points = [];
    for (let i = 0; i < out.length; i += step) {
      const [tx, ty] = out[Math.floor(i)];
      const a = Math.random() * Math.PI * 2;
      const r = Math.max(w, h) * (0.25 + Math.random() * 0.55);
      points.push({
        tx,
        ty,
        a,
        r,
        y: (Math.random() - 0.5) * h * 0.9,
        z: Math.random(),
        s: gap * (0.55 + Math.random() * 0.25),
        d: Math.random() * 0.35, // per-particle delay
        blue: Math.random() < 0.12,
      });
    }
  }

  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const inOut = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function frame(now) {
    if (!start) start = now;
    const t = now - start;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2,
      cy = h / 2;
    const push = Math.max(0, (t - DUR.gather - DUR.hold) / DUR.push);
    const zoom = 1 + inOut(Math.min(1, push)) * 5.5;
    const fade = 1 - Math.min(1, push * 1.4);
    for (const p of points) {
      const g = ease(
        Math.min(1, Math.max(0, (t / DUR.gather - p.d) / (1 - p.d))),
      );
      // orbit position in a rotating ring seen in perspective
      const ang = p.a + t * 0.0009 * (1 - g);
      const depth = 0.55 + 0.45 * Math.sin(ang);
      const ox = cx + Math.cos(ang) * p.r;
      const oy = cy + p.y * depth;
      let x = ox + (p.tx - ox) * g;
      let y = oy + (p.ty - oy) * g;
      x = cx + (x - cx) * zoom;
      y = cy + (y - cy) * zoom;
      // A band of light sweeps across the letters once they are formed.
      const sweep = (t - DUR.gather * 0.8) * 1.4 - w * 0.1;
      const band = Math.exp(-(((p.tx - p.ty * 0.4 - sweep) / 110) ** 2));
      const shimmer = 0.78 + 0.22 * band;
      const alpha =
        (0.25 + 0.75 * g) * (g < 1 ? 0.4 + depth * 0.6 : shimmer) * fade;
      const lit = g === 1 && band > 0.35;
      ctx.fillStyle = lit
        ? `rgba(255,255,255,${alpha})`
        : p.blue
          ? `rgba(110,170,255,${alpha})`
          : `rgba(222,227,234,${alpha})`;
      const s =
        p.s *
        (g < 1 ? 0.6 + depth * 0.6 : 1 + band * 0.25) *
        (1 + (zoom - 1) * 0.6);
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }
    const progress = Math.min(1, t / (DUR.gather + DUR.hold));
    count.textContent = String(Math.round(progress * 100)).padStart(3, "0");
    intro.style.setProperty("--p", progress);
    if (t > DUR.gather * 0.75) intro.classList.add("formed");
    if (push > 0.35) reveal();
    if (t < total) raf = requestAnimationFrame(frame);
    else finish();
  }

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
    setTimeout(() => intro.remove(), 900);
    resolve();
  }
  function onKey(e) {
    if (["Escape", "Enter", " "].includes(e.key)) finish();
  }

  skip.onclick = finish;
  intro.addEventListener("click", (e) => e.target !== skip && finish());
  addEventListener("keydown", onKey);
  addEventListener("resize", () => !finished && setup());
  // Never hold the visitor longer than a few seconds, even if fonts stall.
  setTimeout(finish, total + 2500);
  Promise.race([
    Promise.all([
      document.fonts?.load("500 100px Inter"),
      document.fonts?.load("italic 400 100px Instrument"),
    ]),
    new Promise((r) => setTimeout(r, 600)),
  ])
    .catch(() => {})
    .then(() => {
      setup();
      raf = requestAnimationFrame(frame);
    });
});
