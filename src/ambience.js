// A drifting chord progression synthesized locally. No media files or tracking.
const controls = document.querySelectorAll(".audio-toggle");
const AudioEngine = window.AudioContext || window.webkitAudioContext;
const preference = "jg-muted";
const VOLUME = 1.9;
let context,
  master,
  timer,
  nextChord = 0,
  chordIndex = 0;
let muted = false;
try {
  muted = localStorage.getItem(preference) === "yes";
} catch {}

const harmony = [
  [38, 57, 61, 64, 66],
  [35, 54, 57, 62, 64],
  [31, 50, 57, 59, 66],
  [33, 52, 57, 59, 64],
];
function playNote(midi, start, attack, duration, amplitude, pan) {
  const tone = context.createOscillator();
  const envelope = context.createGain();
  const position = context.createStereoPanner?.();
  tone.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(amplitude, start + attack);
  envelope.gain.exponentialRampToValueAtTime(0.00001, start + duration);
  tone.connect(envelope);
  if (position) {
    position.pan.value = pan;
    envelope.connect(position).connect(master);
  } else envelope.connect(master);
  tone.start(start);
  tone.stop(start + duration);
}

function schedule() {
  if (!context || context.state !== "running" || muted || document.hidden)
    return;
  const now = context.currentTime;
  if (nextChord < now) nextChord = now + 0.05;
  if (nextChord > now + 2) return;
  const chord = harmony[chordIndex++ % harmony.length];
  chord.forEach((pitch, i) => {
    const attack = chordIndex === 1 ? 0.55 + i * 0.2 : 3.5 + i * 0.19;
    const amplitude = [0.11, 0.056, 0.04, 0.034, 0.028][i];
    const side = i % 2 === 0 ? -0.48 : 0.48;
    playNote(pitch, nextChord, attack, 23, amplitude, side);
    playNote(
      pitch + 0.06,
      nextChord,
      attack + 0.3,
      21,
      amplitude * 0.66,
      -side,
    );
  });
  const accent = chordIndex % 2 ? 2 : 4;
  playNote(chord[accent] + 12, nextChord + 1.4, 0.16, 6, 0.025, 0.38);
  playNote(chord[3] + 12, nextChord + 5.1, 0.26, 5, 0.018, -0.4);
  nextChord += 8;
}

function refresh() {
  const playing = !muted && !document.hidden && context?.state === "running";
  for (const button of controls) {
    button.dataset.playing = String(!!playing);
    button.querySelector(".audio-copy").textContent = playing
      ? "Silenciar"
      : "Ativar som";
  }
  clearInterval(timer);
  if (!master) return;
  master.gain.setTargetAtTime(
    playing ? VOLUME : 0,
    context.currentTime,
    playing ? 0.12 : 0.012,
  );
  if (playing) {
    schedule();
    timer = setInterval(schedule, 750);
  }
}

function start() {
  if (muted || document.hidden) return;
  try {
    if (!context) {
      context = new AudioEngine();
      master = context.createGain();
      master.gain.value = 0;
      // The limiter lets the pad play loud without clipping.
      const limiter = context.createDynamicsCompressor();
      limiter.threshold.value = -9;
      limiter.ratio.value = 12;
      limiter.attack.value = 0.01;
      limiter.release.value = 0.3;
      master.connect(limiter).connect(context.destination);
      context.onstatechange = refresh;
    }
    // Some browsers leave resume() pending until playback is explicitly requested.
    if (context.state !== "running") context.resume().then(refresh, refresh);
    refresh();
  } catch {
    controls.forEach((el) => (el.hidden = true));
  }
}
function pause() {
  refresh();
  if (context?.state === "running") context.suspend().catch(refresh);
}

if (AudioEngine) {
  for (const button of controls) {
    button.onclick = () => {
      muted = button.dataset.playing === "true";
      try {
        localStorage.setItem(preference, muted ? "yes" : "no");
      } catch {}
      if (muted) pause();
      else start();
    };
  }
  document.addEventListener("visibilitychange", () =>
    document.hidden ? pause() : start(),
  );
  addEventListener("pageshow", (e) => {
    if (e.persisted) start();
  });
  addEventListener("pagehide", pause);
  // Browsers only allow sound after a gesture, so the first one starts it.
  const first = (e) => {
    if (e.target.closest?.(".audio-toggle")) return;
    start();
    if (context?.state === "running") gestures("removeEventListener");
  };
  const gestures = (method) =>
    ["click", "keydown", "touchend"].forEach((type) =>
      window[method](type, first, { passive: true }),
    );
  gestures("addEventListener");
  start();
} else controls.forEach((el) => (el.hidden = true));
