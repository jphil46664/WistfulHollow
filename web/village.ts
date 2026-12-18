import {
  c,
  backdrop,
  animal,
  car,
  box,
  oval,
  trees,
  rand,
  label,
  ink,
  cream,
  coral,
  gold,
  teal,
  purple,
} from "./art";
import type Layout from "./public/village.json";
export let world: typeof Layout;
let land: HTMLCanvasElement;
export function point(i: number) {
  const [x, y] = world.doors[i];
  return { x, y };
}
const bank = (y: number) => Math.round(480 + 20 * Math.sin(y / 57));
export function solid(x: number, y: number) {
  return (
    x < 9 ||
    y < 12 ||
    x > 951 ||
    y > 714 ||
    (Math.abs(x - bank(y)) < 23 &&
      !world.bridges.some((v) => Math.abs(v - y) < 15)) ||
    world.doors.some(
      ([a, b], i) =>
        Math.abs(x - a) < (i === 15 ? 32 : 52) &&
        y > b - (i === 15 ? 22 : 55) &&
        y < b + 5,
    )
  );
}
function house(x: number, y: number, i: number, name: string) {
  let roof = ["#ab4446", "#487077", "#814358", "#b35b42"][i % 4],
    wood = "#673d47";
  oval(x, y - 2, 60, 10, "#38545180");
  box(x - 49, y - 54, 98, 55, ink);
  box(x - 46, y - 53, 92, 50, "#edb574");
  for (let j = -44; j <= 44; j += 22) box(x + j - 2, y - 45, 4, 43, wood);
  for (let k of [-30, 30]) {
    box(x + k - 10, y - 31, 20, 23, wood);
    box(x + k - 8, y - 29, 16, 19, gold);
    box(x + k - 1, y - 29, 2, 19, wood);
    box(x + k - 8, y - 21, 16, 2, wood);
    box(x + k - 11, y - 10, 23, 5, "#433749");
    for (let u = 0; u < 8; u++)
      oval(
        x + k - 10 + u * 3,
        y - 11 - (u % 3),
        2,
        2,
        u % 2 ? coral : "#738648",
      );
  }
  box(x - 10, y - 30, 20, 30, ink);
  box(x - 8, y - 28, 16, 27, wood);
  box(x + 4, y - 15, 2, 3, gold);
  box(x - 12, y, 24, 4, "#c38d77");
  box(x + 24, y - 86, 12, 35, wood);
  box(x + 22, y - 86, 16, 5, ink);
  for (let j = 0; j < 18; j++) {
    let w = 36 + j;
    box(x - w - 2, y - 78 + 2 * j, w * 2 + 4, 4, ink);
    box(x - w, y - 78 + 2 * j, w * 2, 2, j % 4 ? roof : wood);
    for (let q = -w + 2; q < w - 5; q += 9)
      if (j % 4 === 1) box(x + q, y - 78 + 2 * j, 5, 1, "#ffb075");
  }
  if (i % 3 === 0) {
    for (let j = 0; j < 19; j++) box(x - j, y - 91 + j * 2, j * 2 + 1, 2, ink);
    oval(x, y - 66, 9, 9, cream);
    box(x, y - 73, 1, 8, ink);
    box(x, y - 66, 5, 1, ink);
  }
  box(x - 39, y - 47, 78, 16, ink);
  box(x - 38, y - 46, 76, 1, gold);
  label(name.toUpperCase(), x, y - 35, cream, 10);
}
export function design(data: typeof Layout, names: string[]) {
  world = data;
  land = backdrop(960, 720, () => {
    box(0, 0, 960, 720, "#7fa46b");
    for (let i = 0; i < 1800; i++)
      oval(
        rand(i) * 960,
        rand(i + 9) * 720,
        8 + (i % 14),
        5 + (i % 6),
        ["#8cb16c", "#719762", "#98b56d"][i % 3],
      );
    for (let i = 0; i < 19000; i++) {
      let x = rand(i) * 960,
        y = rand(i + 11) * 720;
      box(x, y, 2, 2, i % 8 ? "#608753" : i % 16 ? cream : gold);
      if (i % 3) box(x + 2, y - 1, 1, 2, "#b4c670");
    }
    for (const path of world.lanes)
      for (let i = 1; i < path.length; i++) {
        let [x, y] = path[i - 1],
          [u, v] = path[i];
        for (let j = 0; j <= 60; j++) {
          let a = j / 60,
            b = Math.sin(a * Math.PI) * 9;
          oval(
            x + (u - x) * a + b,
            y + (v - y) * a - b,
            14 + (j % 2),
            13,
            "#e1ae78",
          );
        }
      }
    for (let i = 0; i < 14000; i++)
      box(
        rand(i + 20) * 960,
        rand(i + 33) * 720,
        3,
        1,
        i % 2 ? "#70465638" : "#fffcae52",
      );
    for (let y = 0; y < 720; y++) {
      let x = bank(y);
      for (let [w, k] of [
        [27, "#496853"],
        [24, "#c79167"],
        [22, "#316479"],
        [19, "#39899a"],
        [14, "#53afaf"],
      ] as const)
        box(x - w, y, w * 2, 1, k);
      if (y % 3 === 0) box(x - 14 + rand(y) * 26, y, 5, 1, teal);
    }
    for (let y of world.bridges) {
      let x = bank(y);
      box(x - 38, y - 17, 76, 36, ink);
      for (let u = -37; u < 38; u += 6) box(x + u, y - 16, 5, 33, "#bd7957");
      for (let v of [-17, 16]) {
        box(x - 38, y + v, 78, 3, "#693b40");
        for (let u = -37; u <= 38; u += 18) box(x + u, y + v - 6, 5, 9, ink);
      }
    }
    for (let i = 0; i < 480; i++) {
      let x = Math.floor(rand(i + 51) * 960),
        y = Math.floor(rand(i + 22) * 720);
      if (
        Math.abs(x - bank(y)) < 36 ||
        world.doors.some(
          ([a, b]) => Math.abs(x - a) < 75 && Math.abs(y - b) < 91,
        ) ||
        world.discoveries.some((d) => Math.hypot(d.x - x, d.y - y) < 48) ||
        world.lanes.some((path) =>
          path.slice(1).some(([a, b], j) => {
            let [u, v] = path[j];
            let f = Math.max(
              0,
              Math.min(
                1,
                ((x - u) * (a - u) + (y - v) * (b - v)) /
                  ((a - u) ** 2 + (b - v) ** 2),
              ),
            );
            return Math.hypot(u + f * (a - u) - x, v + f * (b - v) - y) < 38;
          }),
        )
      )
        continue;
      c.drawImage(trees[i % 4 ? 0 : 1], x - 24, y - 50);
    }
    world.doors.forEach(([x, y], i) =>
      i === 15 ? car(x, y) : house(x, y, i, names[i]),
    );
  });
}
export function landscape(t: number, got: string[]) {
  c.drawImage(land, 0, 0);
  for (let j = 0; j < 80; j++) {
    let y = (j * 31 + t / 65) % 720;
    if (!world.bridges.some((v) => Math.abs(v - y) < 20))
      box(bank(y) - 12 + rand(j) * 22, y, 4, 1, cream);
  }
  for (const d of world.discoveries) {
    let { x, y, kind, id } = d,
      done = got.includes(id);
    if (kind === "friend") {
      animal(1 + (id.length % 6), x, y);
      label(d.name.split(" ")[0], x, y - 28, cream);
    } else if (kind === "well") {
      oval(x, y, 18, 8, ink);
      oval(x, y - 6, 18, 7, "#b79a83");
      oval(x, y - 6, 13, 4, ink);
      for (let a of [-14, 12]) box(x + a, y - 30, 3, 24, "#643943");
      for (let j = 0; j < 10; j++)
        box(x - 10 - j, y - 38 + j, 20 + j * 2, 2, j % 3 ? coral : ink);
    } else if (kind === "sign") {
      box(x - 2, y - 22, 5, 22, ink);
      box(x - 12, y - 20, 25, 11, "#78443d");
      label("...", x, y - 13);
    } else if (!done) {
      if (kind === "flower") {
        box(x, y - 10, 2, 10, ink);
        oval(x, y - 10, 5, 4, "#ed4561");
      } else {
        box(x - 7, y - 8, 15, 10, ink);
        box(x - 6, y - 7, 13, 8, cream);
        box(x + 3, y - 6, 3, 3, coral);
      }
    }
    if (!done)
      label(
        "✦",
        x,
        y -
          (kind === "friend" || kind === "well" ? 43 : 23) +
          Math.sin(t * 0.004) * 2,
        gold,
        14,
      );
  }
}
export function atlas(
  x: number,
  y: number,
  target: number,
  names: string[],
  got: string[],
) {
  box(0, 0, 480, 270, ink);
  c.drawImage(land, 0, 0, 480, 222);
  box(0, 0, 480, 222, "#21173162");
  world.doors.forEach(([u, v], i) => {
    let a = u / 2,
      b = v * 0.308;
    box(a - 30, b - 10, 60, 12, ink);
    label(names[i], a, b, i === target ? gold : cream, 9);
  });
  for (let d of world.discoveries)
    if (!got.includes(d.id)) label("✦", d.x / 2, d.y * 0.308, gold, 10);
  oval(x / 2, y * 0.308, 4, 4, ink);
  oval(x / 2, y * 0.308, 3, 3, teal);
}
