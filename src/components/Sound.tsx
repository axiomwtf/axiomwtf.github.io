import { useEffect, useRef, useState } from "react";
type Status = "waiting" | "on" | "off" | "unavailable";

// Keep a single context alive across client-side route changes. The user's
// preference and the browser's permission to play are independent.
function soundtrack(report: (status: Status) => void) {
  const Context = window.AudioContext;
  if (!Context) {
    report("unavailable");
    return;
  }
  const audio = new Context();
  const mix = audio.createGain();
  mix.gain.value = 0;
  mix.connect(audio.destination);
  let timer: number | undefined,
    bar = 0,
    enabled = true;
  function playBar() {
    const notes = [
      [50, 57, 64, 66, 69],
      [47, 54, 61, 62, 69],
      [43, 50, 57, 59, 66],
      [45, 52, 59, 62, 64],
    ][bar++ % 4];
    function voice(
      note: number,
      offset: number,
      level: number,
      duration: number,
    ) {
      const t = audio.currentTime + offset,
        osc = audio.createOscillator(),
        volume = audio.createGain();
      osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
      volume.gain.setValueAtTime(0, t);
      volume.gain.linearRampToValueAtTime(level, t + 0.17);
      volume.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(volume).connect(mix);
      osc.start(t);
      osc.stop(t + duration + 0.1);
    }
    notes.forEach((note, i) => voice(note, i * 0.18, 0.07, 6));
    for (let j = 0; j < 3; j++)
      voice(
        notes[2 + Math.floor(Math.random() * 3)] + 12,
        j * 1.2 + 0.55,
        0.033,
        3.5,
      );
  }
  function sync() {
    if (audio.state === "closed") return;
    const running = enabled && audio.state === "running";
    if (running && timer === undefined) {
      playBar();
      timer = window.setInterval(playBar, 4800);
    }
    if (!running) {
      clearInterval(timer);
      timer = undefined;
    }
    mix.gain.setTargetAtTime(running ? 0.8 : 0, audio.currentTime, 0.035);
    report(!enabled ? "off" : running ? "on" : "waiting");
  }
  function resume() {
    if (enabled && audio.state !== "running")
      void audio.resume().then(sync, sync);
    sync();
  }
  function unlock(event: Event) {
    // Let the sound button itself handle the very first click, even if a
    // pointer gesture changed the context state before click was dispatched.
    if ((event.target as Element)?.closest?.("#sound")) return;
    if (enabled && audio.state !== "running") resume();
  }
  const events = ["pointerdown", "pointerup", "keydown", "click"];
  events.forEach((name) => document.addEventListener(name, unlock, true));
  audio.onstatechange = sync;
  resume();
  return {
    set(value: boolean) {
      enabled = value;
      resume();
    },
    close() {
      events.forEach((name) =>
        document.removeEventListener(name, unlock, true),
      );
      clearInterval(timer);
      audio.onstatechange = null;
      void audio.close();
    },
  };
}

export function Sound() {
  const [state, setState] = useState<Status>("waiting");
  const player = useRef<ReturnType<typeof soundtrack>>(undefined);
  useEffect(() => {
    player.current = soundtrack(setState);
    return () => player.current?.close();
  }, []);
  const playing = state === "on";
  const label = playing
    ? "Sound on"
    : state === "waiting"
      ? "Play sound"
      : state === "off"
        ? "Sound off"
        : "Audio unavailable";
  return (
    <button
      id="sound"
      type="button"
      title={label}
      aria-label={playing ? "Mute sound" : label}
      disabled={state === "unavailable"}
      onClick={() => player.current?.set(!playing)}
    >
      <svg viewBox="0 0 20 16" aria-hidden="true">
        <path d="M0 5h4V3h2V1h3v14H6v-2H4v-2H0Z" />
        <path
          d={
            playing
              ? "M11 5h2v6h-2ZM15 2h2v2h2v8h-2v2h-2v-3h2V5h-2Z"
              : state === "waiting"
                ? "M12 3L20 8L12 13Z"
                : "M12 5h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2Z"
          }
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}
