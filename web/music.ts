import score from "./public/score.json";
let next = 0,
  beat = 0,
  bus: GainNode,
  mode = "";
export function music(a: AudioContext | undefined, on: boolean, scene: string) {
  if (!a) return;
  if (!bus) {
    bus = a.createGain();
    bus.connect(a.destination);
  }
  bus.gain.setTargetAtTime(on && !document.hidden ? 1 : 0, a.currentTime, 0.03);
  if (!on || document.hidden) return;
  if (scene !== mode) {
    beat = 0;
    next = a.currentTime;
    mode = scene;
  }
  const slow = scene !== "day",
    step = score.step * (slow ? 1.45 : 1);
  if (next < a.currentTime) next = a.currentTime;
  while (next < a.currentTime + 0.14) {
    const at = next;
    function play(m: number, kind: OscillatorType, level: number, len: number) {
      if (!m) return;
      let o = a!.createOscillator(),
        g = a!.createGain();
      o.type = kind;
      o.frequency.value = 440 * 2 ** ((m - 69) / 12);
      o.connect(g);
      g.connect(bus);
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(level, at + 0.013);
      g.gain.exponentialRampToValueAtTime(0.0001, at + len * step);
      o.start(at);
      o.stop(at + len * step);
    }
    let root = score.roots[Math.floor(beat / 8) % score.roots.length];
    if (scene !== "silence") {
      play(
        score.melody[beat % score.melody.length],
        slow ? "triangle" : "square",
        slow ? 0.036 : 0.014,
        1.9,
      );
      if (beat % 4 === 0) play(root - 12, "triangle", 0.046, 4);
      if (!slow && beat % 2)
        play(
          root + [12, 7, 19, 7][Math.floor(beat / 2) % 4],
          "square",
          0.006,
          0.9,
        );
    }
    beat++;
    next += step;
  }
}
