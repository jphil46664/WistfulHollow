import { box, oval, ink, gold, label, cream, coral, teal, rand } from "./art";
export const widths = [
  111, 59, 48, 66, 42, 64, 55, 40, 67, 61, 83, 47, 38, 38, 48, 32, 55, 37, 43,
];
const roofs = [
  "#475566",
  "#914443",
  "#be5351",
  "#416462",
  "#597897",
  "#b84846",
  "#704a64",
  "#97465b",
  "#683151",
  "#395566",
  "#495163",
  "#414579",
  "#7c463c",
  "#376565",
  "#673f4b",
  "",
  "#b56943",
  "#865053",
  "#424057",
];
const walls = [
  "#ae9091",
  "#cb7660",
  "#deb478",
  "#b88760",
  "#f2be88",
  "#86b2a1",
  "#cb805d",
  "#dd997d",
  "#b85953",
  "#c78767",
  "#dba577",
  "#605585",
  "#d0a589",
  "#82aa9d",
  "#c19c80",
  "",
  "#f0bd82",
  "#bf7067",
  "#ba8370",
];
export function building(x: number, y: number, i: number, name: string) {
  const w = widths[i],
    roof = roofs[i],
    wall = walls[i],
    h = [
      104, 74, 45, 65, 48, 52, 71, 44, 78, 73, 87, 46, 41, 43, 69, 0, 81, 49,
      72,
    ][i];
  const top = y - h;
  oval(x, y + 1, w + 7, 7, "#3b3b4855");
  box(x - w, top, w * 2, h, ink);
  box(x - w + 3, top + 3, w * 2 - 6, h - 6, wall);
  for (let j = 0; j < w * 2; j++)
    box(
      x - w + 5 + rand(j) * (2 * w - 15),
      top + 5 + rand(j + 44) * (h - 12),
      5,
      2,
      "#43243532",
    );
  if ([0, 5, 8, 11, 14].includes(i)) {
    box(x - w - 2, top - 5, w * 2 + 4, 10, ink);
    box(x - w, top - 4, w * 2, 4, cream);
    if (i === 8 || i === 11) {
      for (let j = 0; j < 4; j++)
        box(x - 19 + j * 3, top - 5 - j * 6, 38 - j * 6, 6, roof);
      label(i === 8 ? "★" : "◆", x, top - 12, gold, 13);
    }
  } else {
    box(x + w - 21, top - 22, 10, 26, ink);
    box(x + w - 20, top - 20, 7, 23, "#944f43");
    for (let j = 0; j < 13; j++) {
      const a = w + 4 - (12 - j) * (i === 3 ? 1 : 2);
      box(x - a - 2, top + j * 2 - 22, a * 2 + 4, 4, ink);
      box(x - a, top + j * 2 - 22, a * 2, 2, roof);
      if (j % 3 === 0)
        for (let k = -a; k < a - 6; k += 8)
          box(x + k, top + j * 2 - 22, 5, 1, "#ffb49a80");
    }
  }
  function pane(u: number, v: number, lit: boolean) {
    box(u - 8, v - 16, 16, 19, ink);
    box(u - 6, v - 14, 12, 15, lit ? "#ffcd79" : "#427084");
    box(u - 6, v - 14, 12, 4, lit ? "#e78759" : "#32415b");
    box(u, v - 14, 1, 16, ink);
    box(u - 6, v - 7, 13, 1, ink);
    box(u - 9, v + 2, 18, 2, cream);
  }
  for (let sign of [-1, 1])
    for (let a = 22; a < w - 6; a += 20)
      pane(x + sign * a, y - 10, i !== 0 && i !== 11);
  if (h >= 64) {
    for (let a = -w + 13; a < w - 7; a += 21)
      pane(x + a, top + 24, i !== 0 && a % 3 !== 0);
  }
  if (i === 0) {
    for (let j = 0; j < 2; j++)
      for (let a = -w + 8; a < w - 8; a += 14) {
        box(x + a, top + 6 + j * 23, 13, 21, "#2d334e");
        box(x + a, top + 7 + j * 23, 11, 17, a % 5 ? "#4a6678" : "#927486");
        box(x + a, top + 7 + j * 23, 3, 17, "#90a6aa");
      }
    box(x - 51, top - 19, 102, 22, ink);
    label("HOLLOW MALL", x, top - 5, coral, 13);
    for (let a of [-103, -63, 63, 103]) {
      box(x + a - 3, top, 7, h, "#efd2aa");
      box(x + a, top, 2, h, "#987675");
    }
    name = "CLOSING SALE";
  }
  if ([1, 4, 5, 6, 7, 13, 16, 17].includes(i)) {
    for (let u = -w + 3; u < w - 5; u += 6)
      box(
        x + u,
        y - 32,
        6,
        9,
        u % 4 < -1 || Math.abs(u % 4) < 2 ? roof : cream,
      );
    for (let a of [-21, 21])
      for (let j = -7; j <= 7; j += 4)
        oval(x + a + j, y - 6, 3, 2, j < 0 ? coral : gold);
  }
  if (i === 10 || i === 9 || i === 14) {
    for (let a of [-w + 5, -13, 13, w - 5]) {
      box(x + a - 3, y - 48, 6, 48, cream);
      box(x + a - 5, y - 5, 10, 5, "#9b6c66");
    }
  }
  if (i === 3 || i === 10 || i === 18) {
    box(x - 14, top - 19, 28, 30, ink);
    oval(x, top - 7, 11, 11, cream);
    box(x, top - 15, 1, 9, ink);
    box(x, top - 7, i === 3 ? 6 : 1, i === 3 ? 1 : 7, ink);
  }
  if (i === 2) {
    for (let j = 0; j < 14; j++) {
      let a = j * 0.45;
      oval(
        x + Math.cos(a) * 24,
        top - 11 + Math.sin(a) * 22,
        4,
        4,
        j % 2 ? gold : coral,
      );
    }
  }
  if (i === 12) {
    box(x - 14, top - 26, 28, 29, ink);
    label("35mm", x, top - 10, gold);
  }
  if (i === 16) {
    oval(x, top - 9, 15, 8, ink);
    oval(x, top - 9, 12, 6, gold);
    for (let j = -6; j <= 6; j += 6) box(x + j, top - 14, 2, 7, roof);
  }
  box(x - 10, y - 24, 20, 24, ink);
  box(x - 8, y - 22, 16, 22, roof);
  box(x - 5, y - 20, 10, 8, gold);
  box(x + 5, y - 9, 2, 2, cream);
  box(x - 12, y, 24, 3, "#c89577");
  let v = y - (h >= 64 ? 37 : 33),
    a = Math.min(w - 3, Math.max(25, name.length * 3 + 7));
  box(x - a, v - 11, a * 2, 15, ink);
  label(name.toUpperCase(), x, v, i === 11 ? teal : cream, 9);
  if ([8, 11, 5, 2].includes(i))
    for (let j = -a; j < a; j += 5) {
      box(x + j, v - 11, 2, 2, gold);
      box(x + j, v + 3, 2, 2, gold);
    }
}
export function piazza() {
  oval(267, 342, 153, 95, "#907875");
  for (let j = -15; j <= 15; j++)
    for (let k = -16; k <= 16; k++) {
      let x = k * 10 + (j % 2) * 5,
        y = j * 6;
      if ((x / 148) ** 2 + (y / 92) ** 2 < 1)
        box(
          262 + x,
          339 + y,
          9,
          5,
          ["#c8917a", "#dfa785", "#d59e80", "#efbc91"][
            Math.floor(rand(j * 43 + k) * 4)
          ],
        );
    }
  for (let r of [62, 54, 30])
    for (let j = 0; j < 70; j++)
      oval(
        267 + r * Math.cos(j * 0.09),
        346 + r * 0.66 * Math.sin(j * 0.09),
        2,
        1,
        cream,
      );
  for (let x of [165, 360])
    for (let y of [301, 413]) {
      oval(x, y, 18, 6, "#75565b");
      for (let j = -14; j <= 14; j += 3) {
        oval(x + j, y - 4, 4, 4, "#567658");
        oval(x + j, y - 7, 2, 2, j % 2 ? coral : gold);
      }
      box(x - 2, y - 36, 4, 34, ink);
      box(x - 6, y - 46, 12, 15, ink);
      box(x - 4, y - 44, 8, 11, gold);
      box(x - 8, y - 47, 16, 3, ink);
      box(x - 1, y - 51, 2, 6, ink);
    }
}
export function founder(x: number, y: number, fixed: boolean) {
  const dark = "#254346",
    bronze = "#579384",
    shine = "#add6ad";
  oval(x, y, 29, 8, "#61455280");
  for (let j = 0; j < 3; j++) {
    box(x - 23 + j * 3, y - j * 6 - 6, 46 - j * 6, 7, ink);
    box(x - 22 + j * 3, y - j * 6 - 6, 44 - j * 6, 4, "#a18276");
  }
  box(x - 14, y - 16, 28, 13, ink);
  label("1886", x, y - 6, gold, 8);
  for (let i of [-1, 1]) {
    oval(x + i * 8, y - 22, 8, 5, dark);
    oval(x + i * 8, y - 23, 6, 3, bronze);
    oval(x + i * 13, y - 52, 7, 7, dark);
    oval(x + i * 13, y - 52, 5, 5, shine);
    oval(x + i * 13, y - 52, 3, 3, bronze);
    oval(x + i * 20, y - 9, 2, 2, fixed ? gold : ink);
  }
  oval(x, y - 33, 15, 13, dark);
  oval(x, y - 32, 12, 10, bronze);
  oval(x + 14, y - 32, 5, 8, dark);
  oval(x - 15, y - 38, 6, 7, bronze);
  oval(x - 18, y - 43, 5, 6, gold);
  oval(x, y - 46, 17, 14, dark);
  oval(x, y - 47, 15, 12, bronze);
  for (let i of [-1, 1]) {
    oval(x + i * 7, y - 47, 2, 2, ink);
    box(x + i * 7, y - 48, 1, 1, cream);
    oval(x + i * 4, y - 34, 4, 3, gold);
  }
  oval(x, y - 42, 7, 4, shine);
  oval(x, y - 44, 3, 2, ink);
  box(x, y - 43, 1, 3, dark);
  box(x - 9, y - 71, 18, 15, dark);
  box(x - 8, y - 70, 3, 11, bronze);
  box(x - 9, y - 61, 18, 3, gold);
  box(x - 13, y - 58, 26, 3, ink);
}
