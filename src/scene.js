const art = document.querySelector(".art");
const canvas = art.querySelector("canvas");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let model,
  loading = false,
  drag,
  x = 0,
  y = 0,
  rx = 0,
  ry = 0,
  mx = 0,
  my = 0,
  frame,
  visible = true;
let software = false,
  clock = 0,
  last = 0;
function request() {
  if (!frame && model && visible && !document.hidden)
    frame = requestAnimationFrame(draw);
}
function draw(now) {
  frame = null;
  if (!visible) return;
  const active = !software && !reduced.matches;
  if (active && !drag && now - last < 33) return request();
  if (active) clock += Math.min(now - last, 65) * 0.001;
  last = now;
  // With reduced motion nothing moves by itself, but dragging still glides.
  const lag = software ? 1 : 0.18;
  rx += (x + mx - rx) * lag;
  ry += (y + my - ry) * lag;
  const scroll = reduced.matches ? 0 : Math.min(1, scrollY / innerHeight);
  model.render(
    0.91 + rx + Math.sin(clock * 0.49) * 0.09,
    -0.47 + ry + Math.sin(clock * 0.37) * 0.14,
    1.2 + scroll * 0.42 + Math.sin(clock * 0.24) * 0.1,
    Math.hypot(rx, ry) + scroll,
  );
  art.classList.add("loaded");
  const settling = Math.hypot(x + mx - rx, y + my - ry) > 0.001;
  if (active || settling) request();
}
async function enable() {
  if (model || loading) return;
  loading = true;
  try {
    const gl = canvas.getContext("webgl2", {
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    software =
      !!ext &&
      /swiftshader|software rasterizer|llvmpipe/i.test(
        gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      );
    if (software && !drag && document.activeElement !== art) return;
    const { sculpture } = await import("./sculpture.js");
    model = sculpture(canvas, gl);
    request();
  } catch {
    art.classList.remove("loaded");
  } finally {
    loading = false;
  }
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  request();
}).observe(art);
canvas.addEventListener("webglcontextlost", () => {
  visible = false;
  model = null;
  art.classList.remove("loaded");
});
art.onpointerdown = (e) => {
  if (e.button !== 0) return;
  art.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY];
  mx = my = 0;
  enable();
};
art.onpointermove = (e) => {
  if (drag) {
    x += (e.clientY - drag[1]) * 0.008;
    y += (e.clientX - drag[0]) * 0.008;
    drag = [e.clientX, e.clientY];
  } else if (!reduced.matches && e.pointerType === "mouse" && !software) {
    const box = art.getBoundingClientRect();
    mx = ((e.clientY - box.top) / box.height - 0.5) * 0.45;
    my = ((e.clientX - box.left) / box.width - 0.5) * 0.45;
  }
  request();
};
art.onpointerleave = () => {
  mx = my = 0;
  request();
};
art.onlostpointercapture = () => (drag = null);
art.ondblclick = () => {
  x = y = mx = my = 0;
  request();
};
art.onkeydown = (e) => {
  if (e.key === "Enter") return art.ondblclick();
  if (!e.key.startsWith("Arrow")) return;
  e.preventDefault();
  enable();
  if (e.key === "ArrowLeft") y -= 0.23;
  if (e.key === "ArrowRight") y += 0.23;
  if (e.key === "ArrowUp") x -= 0.23;
  if (e.key === "ArrowDown") x += 0.23;
  request();
};
addEventListener("resize", () => {
  model?.resize();
  request();
});
document.addEventListener("visibilitychange", request);
reduced.onchange = request;
if (innerWidth > 760 && !navigator.connection?.saveData)
  setTimeout(enable, 1250);
