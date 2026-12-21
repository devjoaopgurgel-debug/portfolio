import { Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Scene, { type Screen } from "./Scene";
import { names } from "./names";
import { tick } from "./motion";
import type { ComponentId, DemoState, Material, Quote } from "./types";
import "./style.css";

const idle: DemoState = { step: -1, running: false, paused: false, elapsed: 0 };
// Sample weight in grams and points, only for this demonstration.
const quotes: Record<Material, Quote> = {
  Plástico: { weight: 38, points: 4 },
  Metal: { weight: 24, points: 3 },
  Papel: { weight: 15, points: 2 },
};
const outside: ComponentId[] = ["carcaca", "display", "entrada", "porta"];

function screenFor(step: number, material: Material): Screen {
  if (step < 0) return "inicio";
  if (step < 5) return "deposito";
  if (step === 5) return "pesagem";
  if (step < 10) return "resultado";
  if (step < 12) return material === "Papel" ? "coleta" : "compactacao";
  return step === 12 ? "coleta" : "final";
}

function App() {
  const [material, setMaterial] = useState<Material>("Plástico");
  const [demo, setDemo] = useState<DemoState>(idle);
  const [interior, setInterior] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [selected, setSelected] = useState<ComponentId | null>(null);
  const [door, setDoor] = useState(false);
  const [tray, setTray] = useState(false);
  const [contents, setContents] = useState<Material[]>([]);
  const [reset, setReset] = useState(0);
  const [taps, setTaps] = useState(0);

  useEffect(() => {
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setDemo((s) => tick(s, dt));
    }, 33);
    return () => clearInterval(id);
  }, []);
  // The bin keeps up to six items, then is emptied.
  useEffect(() => {
    if (demo.step === 13)
      setContents((c) => [...(c.length >= 6 ? [] : c), material]);
  }, [demo.step === 13]);

  const recycle = (m: Material) => {
    setMaterial(m);
    setSelected(null);
    setExploded(false);
    setDoor(false);
    setTray(false);
    setInterior(true);
    setDemo({ ...idle, step: 0, running: true });
  };
  const select = (id: ComponentId) => {
    if (demo.running) return;
    setSelected(id);
    setTaps((n) => n + 1);
    if (id === "porta" && !tray) setDoor((o) => !o);
    if (id === "recipiente") {
      setDoor(true);
      setTray((o) => !o);
    }
    if (!outside.includes(id)) setInterior(true);
  };
  const restart = () => {
    setDemo(idle);
    setInterior(false);
    setExploded(false);
    setSelected(null);
    setDoor(false);
    setTray(false);
    setContents([]);
    setReset((n) => n + 1);
  };
  const noop = () => {};

  return (
    <>
      <main aria-label="Máquina de reciclagem em 3D. Arraste para girar.">
        <Suspense fallback={<p className="loading">Carregando…</p>}>
          <Scene
            material={material}
            setMaterial={setMaterial}
            onManual={noop}
            onScan={noop}
            setScreen={noop}
            onDemo={() => recycle(material)}
            reset={reset}
            inspection={taps}
            view="geral"
            interior={interior}
            exploded={exploded}
            wires={false}
            selected={selected}
            onSelect={select}
            screen={screenFor(demo.step, material)}
            user={null}
            demo={demo}
            quote={quotes[material]}
            doorOpen={door}
            trayOut={tray}
            contents={contents}
            blocked=""
          />
        </Suspense>
      </main>
      <p className="tag" role="status">
        {selected && !demo.running ? names[selected] : ""}
      </p>
      <nav aria-label="Controles da máquina">
        <div role="group" aria-label="Reciclar">
          {(Object.keys(quotes) as Material[]).map((m) => (
            <button
              key={m}
              className={demo.running && m === material ? "on" : ""}
              disabled={demo.running}
              onClick={() => recycle(m)}
            >
              {m}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Analisar">
          <button
            aria-pressed={interior && !exploded}
            disabled={demo.running}
            onClick={() => {
              setInterior(exploded || !interior);
              setExploded(false);
            }}
          >
            Interior
          </button>
          <button
            aria-pressed={exploded}
            disabled={demo.running}
            onClick={() => {
              setInterior(!exploded);
              setExploded(!exploded);
            }}
          >
            Desmontar
          </button>
          <button onClick={restart}>Reiniciar</button>
        </div>
      </nav>
    </>
  );
}

createRoot(document.getElementById("app")!).render(<App />);

// In a background tab the first canvas measurement can be missed, which leaves
// it blank at the default 300px width. Ask again until it fills the page.
const measure = setInterval(() => {
  const canvas = document.querySelector("canvas");
  if (canvas?.style.width) clearInterval(measure);
  else if (canvas) window.dispatchEvent(new Event("resize"));
}, 400);
