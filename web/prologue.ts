import { c, box, oval, animal, ink, cream, gold, teal, rand } from "./art";
export function bedside(t: number, step: number) {
  const still = step >= 4,
    dawn = step >= 5;
  box(0, 0, 480, 270, "#27324b");
  for (let j = 0; j < 90; j++)
    box(0, j * 2, 480, 2, "hsl(215,26%," + (18 + j * 0.24) + "%)");
  box(50, 9, 180, 106, ink);
  for (let i = 0; i < 94; i++)
    box(
      54,
      13 + i,
      172,
      1,
      "hsl(" +
        (dawn ? 330 + i * 0.6 : 239 - i * 0.26) +
        ",45%," +
        (dawn ? 45 : 20 + i * 0.32) +
        "%)",
    );
  oval(182, 42, 18, 18, dawn ? gold : cream);
  for (let j = 0; j < 21; j++) {
    let y = 94 - rand(j) * 26;
    box(54 + j * 8, y, 9, 108 - y, ink);
    box(56 + j * 8, y + 3, 2, 2, gold);
  }
  if (!dawn)
    for (let i = 0; i < 90; i++)
      box(
        55 + rand(i) * 169,
        13 + ((rand(i + 8) * 84 + t * 0.07) % 87),
        1,
        6,
        "#a8def480",
      );
  for (let x of [100, 171]) box(x, 10, 5, 100, ink);
  box(45, 108, 192, 6, "#bb8581");
  for (let x of [23, 214, 411])
    for (let i = 0; i < 6; i++)
      box(x + i * 7, 0, 7, 125 + (i % 3) * 3, i % 2 ? "#426177" : "#57778a");
  box(0, 153, 480, 120, "#222337");
  box(327, 26, 64, 43, ink);
  box(331, 30, 56, 35, "#0c2333");
  box(356, 69, 5, 80, ink);
  if (!still)
    for (let i = 0; i < 52; i++) {
      let p = (i + Math.floor(t / 24)) % 38;
      box(
        333 + i,
        48 + (p === 4 ? -10 : p === 5 ? 8 : 0),
        1,
        p === 4 ? 12 : 2,
        teal,
      );
    }
  box(132, 137, 231, 20, ink);
  box(336, 93, 8, 66, "#90adba");
  box(149, 120, 186, 19, "#83adc4");
  oval(295, 107, 39, 22, "#d7e1d8");
  const y = still ? 102 : 101 + Math.round(Math.sin(t * 0.002));
  for (let i of [-17, 17]) {
    oval(291 + i, y - 11, 8, 9, ink);
    oval(291 + i, y - 11, 6, 6, "#c0835e");
  }
  oval(291, y, 22, 18, ink);
  oval(291, y, 20, 16, "#c0835e");
  for (let i of [-9, 9]) box(290 + i, y - 3, still ? 6 : 3, still ? 2 : 5, ink);
  oval(290, y + 7, 10, 6, "#ffcb94");
  box(287, y + 3, 6, 4, ink);
  oval(277, 123, 32, 13, "#7197ae");
  oval(226, 128, 64, 17, "#7197ae");
  box(147, 125, 144, 18, "#7296aa");
  box(149, 124, 142, 5, cream);
  c.save();
  c.translate(step === 0 ? 94 : 153, 158);
  c.scale(3, 3);
  animal(0, 0, 0, 0, 2);
  c.restore();
  if (step > 0) {
    box(175, 121, 30, 12, "#b34443");
    oval(207, 126, 9, 7, "#a76444");
    oval(219, 123, 8, 6, "#c0835e");
  }
  for (let j = 0; j < 30; j++)
    box(125 + rand(j) * 235, rand(j + 1) * 130, 1, 1, "#fff6db80");
}
