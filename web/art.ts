export let c = document.querySelector("canvas")!.getContext("2d")!;
c.imageSmoothingEnabled = false;
export const ink = "#1b172b",
  gold = "#ffdc87",
  coral = "#ff8a74",
  teal = "#83e5c4",
  cream = "#ffedc8",
  purple = "#544060";
export function box(x: number, y: number, w: number, h: number, k: string) {
  c.fillStyle = k;
  c.fillRect(Math.floor(x), Math.floor(y), w, h);
}
export function oval(x: number, y: number, w: number, h: number, k: string) {
  for (let i = -h; i <= h; i++) {
    let a = Math.round(w * Math.sqrt(1 - (i * i) / h / h));
    box(x - a, y + i, a * 2 + 1, 1, k);
  }
}
export function label(s: string, x: number, y: number, k = cream, size = 9) {
  c.textAlign = "center";
  c.font = "bold " + size + "px monospace";
  c.fillStyle = ink;
  c.fillText(s, x, y + 1);
  c.fillStyle = k;
  c.fillText(s, x, y);
}
export const rand = (n: number) => Math.abs(Math.sin(n * 153.73) * 13421) % 1;
export const trees = ["oak", "maple"].map((n) => {
  let im = new Image();
  im.src = "./art/" + n + ".png";
  return im;
});
const cast = new Image();
cast.src = "./art/cast.png";
export function animal(n: number, x: number, y: number, walk = 0, dir = 0) {
  if (!cast.naturalWidth) return;
  c.drawImage(
    cast,
    walk === 0 ? 0 : walk === 1 ? 32 : 64,
    (n * 4 + dir) * 40,
    32,
    40,
    Math.round(x) - 16,
    Math.round(y) - 35,
    32,
    40,
  );
}
export function pan(x: number, y: number) {
  for (let i = 0; i < 38; i++)
    box(x - 3 - i / 4, y + i, 7 + Math.floor(i / 2), 1, ink);
  for (let s of [-1, 1]) {
    for (let i = 0; i < 15; i++)
      box(x + s * Math.round(3 + 8 * Math.sin(i / 6)) - 1, y - i, 3, 4, ink);
    box(x + s * 3 - 1, y + 3, 2, 1, gold);
  }
}
export function skyline(t: number) {
  for (let y = 0; y < 185; y++)
    box(
      0,
      y,
      480,
      1,
      "hsl(" +
        Math.floor(249 + ((y * 0.78) % 360)) +
        ", " +
        (34 + y / 4) +
        "%, " +
        (15 + y * 0.34) +
        "%)",
    );
  oval(351, 142, 38, 38, "#ffb67c");
  for (let j = 0; j < 85; j++) {
    let y = rand(j) * 148;
    box(
      ((rand(j + 6) * 480 + t * 0.002) % 510) - 30,
      y,
      y < 90 ? 1 : rand(j) * 83,
      1,
      y < 90 ? cream : "#e77780",
    );
  }
  for (let l = 0; l < 3; l++)
    for (let i = 0; i < 32; i++) {
      let x = i * 17,
        y = Math.floor(158 + l * 15 - rand(i + l * 19) * 37);
      box(x, y, 18, 70, ["#93506a", "#503652", "#29233c"][l]);
      box(x + 4, y - 4, 9, 5, ["#93506a", "#503652", "#29233c"][l]);
      for (let j = 0; j < 12; j++)
        if (rand(i * 13 + j) > 0.6)
          box(
            x + 2 + (j % 3) * 5,
            y + 4 + Math.floor(j / 3) * 6,
            3,
            2,
            l === 1 ? teal : coral,
          );
    }
  box(0, 190, 480, 80, ink);
  for (let i = 0; i < 300; i++)
    box(
      rand(i) * 480,
      191 + rand(i + 8) * 79,
      rand(i + 21) * 20,
      1,
      i % 4 ? "#34263f" : "#593048",
    );
  for (let i = 0; i < 45; i++) {
    let x = i % 2 ? rand(i) * 110 : 390 + rand(i) * 90;
    c.drawImage(trees[i % 2], x - 24, 112 + rand(i + 2) * 65, 64, 76);
  }
  box(122, 130, 4, 77, ink);
  box(188, 130, 4, 77, ink);
  box(108, 126, 98, 33, ink);
  box(110, 128, 94, 29, coral);
  box(111, 129, 92, 27, "#39243e");
  label("WELCOME TO", 157, 139, gold, 7);
  label("THE HOLLOW", 157, 151, teal, 12);
  car(337, 208);
  c.save();
  c.translate(247, 220);
  c.scale(2, 2);
  animal(0, 0, 0, 0, 3);
  c.restore();
  if (t % 9000 > 8100) pan(391, 157);
}
export function car(x: number, y: number) {
  box(x - 31, y - 18, 62, 15, ink);
  box(x - 29, y - 17, 58, 11, "#327279");
  box(x - 19, y - 27, 36, 12, ink);
  box(x - 16, y - 25, 30, 8, "#577189");
  box(x, y - 26, 3, 11, ink);
  for (let i of [-18, 18]) oval(x + i, y - 5, 6, 6, ink);
  box(x + 25, y - 15, 5, 4, gold);
  box(x - 30, y - 15, 5, 4, coral);
}
export function shop(x: number, y: number, s: string, i: number) {
  let k = [teal, coral, gold, "#e696c1"][i % 4];
  box(x - 68, y - 73, 136, 77, ink);
  box(x - 65, y - 70, 130, 69, purple);
  box(x - 68, y - 66, 136, 22, ink);
  box(x - 63, y - 64, 126, 1, k);
  label(s.toUpperCase(), x, y - 50, k, 12);
  for (let j = -2; j <= 2; j++) {
    let a = x + j * 24;
    box(a - 11, y - 36, 22, 36, ink);
    box(a - 9, y - 34, 18, j ? 24 : 29, j ? "#345166" : "#724359");
    for (let u = 0; u < 4; u++)
      box(a - 8 + u * 4, y - 32, 3, rand(u + i + j) * 17, k + "77");
    if (j) box(a - 10, y - 18, 20, 2, ink);
    else box(a + 5, y - 17, 2, 3, gold);
  }
  for (let j = 0; j < 16; j++)
    box(x - 64 + j * 8, y - 43, 8, 8, j % 2 ? k : "#803c58");
  for (let j = 0; j < 17; j++)
    box(x - 66 + rand(i * 17 + j) * 130, y - 5 + rand(j) * 9, 3, 2, "#758856");
}
export function backdrop(w: number, h: number, draw: () => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const original = c;
  c = canvas.getContext("2d")!;
  c.imageSmoothingEnabled = false;
  try {
    draw();
  } finally {
    c = original;
  }
  return canvas;
}
