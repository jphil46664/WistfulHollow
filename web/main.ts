import Phaser from "phaser";
const box = document.querySelector("article")!,
  promptBox = document.querySelector("aside")!,
  form = document.querySelector("form")!,
  answer = document.querySelector("input")!,
  status = document.querySelector("span")!;
const key = "wistful:well:v1";
let solved = false,
  ended = false;
try {
  solved = localStorage.getItem(key) === "open";
} catch {}
function save() {
  status.textContent = solved ? "◆ Gate open" : "◇ Gate locked";
  try {
    localStorage.setItem(key, solved ? "open" : "closed");
  } catch {
    status.textContent += " · Session only";
  }
}
function closeBox() {
  box.hidden = true;
  answer.blur();
}
document.querySelector<HTMLButtonElement>("#close")!.onclick = closeBox;
document.querySelector<HTMLButtonElement>("#reset")!.onclick = () => {
  if (confirm("Restart and clear the gate puzzle?")) {
    solved = false;
    save();
    location.reload();
  }
};
const keys = new Set<string>();
window.onblur = () => keys.clear();
type Area = {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
};
type Entry = {
  title: string;
  text: string;
  after?: string;
  answers?: string[];
  hint?: string;
};
class Village extends Phaser.Scene {
  hero!: Phaser.GameObjects.Sprite;
  areas: Area[] = [];
  story!: Record<string, Entry>;
  ground!: number[];
  cols = 0;
  gate!: Phaser.GameObjects.Image;
  facing = 0;
  preload() {
    this.load.json("map", "village.tmj");
    this.load.json("story", "story.json");
    for (const name of ["hero", "keeper", "tiles"]) {
      this.load.spritesheet(name, "art/" + name + ".png", {
        frameWidth: 16,
        frameHeight: name === "tiles" ? 16 : 24,
      });
    }
    for (const name of ["home", "well", "gate", "oak", "maple"])
      this.load.image(name, "art/" + name + ".png");
  }
  create() {
    save();
    const map = this.cache.json.get("map");
    this.story = this.cache.json.get("story");
    this.cols = map.width;
    this.ground = map.layers.find((l: any) => l.name === "Ground").data;
    this.ground.forEach((tile, i) =>
      this.add
        .image(
          (i % map.width) * 16,
          Math.floor(i / map.width) * 16,
          "tiles",
          tile - 1,
        )
        .setOrigin(0),
    );
    for (const a of map.layers.find((l: any) => l.name === "Objects")
      .objects as Area[]) {
      const x = a.x + a.width / 2,
        y = a.y + a.height;
      if (a.name === "hero") {
        this.hero = this.add.sprite(x, y, "hero").setOrigin(0.5, 1).setDepth(y);
        continue;
      }
      this.areas.push(a);
      const sprite = this.add.image(x, y, a.name).setOrigin(0.5, 1).setDepth(y);
      if (a.name === "gate") this.gate = sprite.setVisible(!solved);
    }
    this.cameras.main
      .setBounds(0, 0, map.width * 16, map.height * 16)
      .startFollow(this.hero, true);
    window.onkeyup = (e) => keys.delete(e.code);
    window.onkeydown = (e) => {
      if (e.repeat) return;
      if (e.code === "Escape") {
        closeBox();
        return;
      }
      if (!box.hidden) {
        if (form.hidden && e.code === "KeyE") closeBox();
        return;
      }
      if (e.code === "KeyE") {
        e.preventDefault();
        const a = this.nearest();
        if (a) this.show(a.name);
      } else keys.add(e.code);
      if (e.code.startsWith("Arrow")) e.preventDefault();
    };
  }
  nearest() {
    let best = 27,
      chosen: Area | undefined;
    const { x, y } = this.hero;
    for (const a of this.areas) {
      if (!this.story[a.name] || (a.name === "gate" && solved)) continue;
      const dist = Math.hypot(
        Math.max(a.x - x, 0, x - a.x - a.width),
        Math.max(a.y - y + 4, 0, y - 4 - a.y - a.height),
      );
      if (dist < best) {
        best = dist;
        chosen = a;
      }
    }
    return chosen;
  }
  show(id: string) {
    const entry = this.story[id];
    keys.clear();
    box.hidden = false;
    promptBox.hidden = true;
    box.querySelector("b")!.textContent = entry.title;
    const body = box.querySelector("p")!;
    body.textContent = (solved && entry.after) || entry.text;
    form.hidden = solved || !entry.answers;
    if (!form.hidden) {
      answer.value = "";
      answer.focus();
      form.onsubmit = (e) => {
        e.preventDefault();
        if (
          entry.answers!.some(
            (s) => s.toLowerCase() === answer.value.trim().toLowerCase(),
          )
        ) {
          solved = true;
          this.gate.setVisible(false);
          save();
          this.show(id);
        } else {
          body.textContent = entry.text + " " + entry.hint;
          answer.select();
        }
      };
    }
  }
  blocked(x: number, y: number) {
    for (const u of [x - 5, x + 5])
      for (const v of [y - 8, y - 1]) {
        if (
          u < 0 ||
          u >= this.cols * 16 ||
          v < 0 ||
          v >= (this.ground.length / this.cols) * 16 ||
          this.ground[Math.floor(v / 16) * this.cols + Math.floor(u / 16)] === 5
        )
          return true;
      }
    return this.areas.some(
      (a) =>
        !(a.name === "gate" && solved) &&
        x + 5 > a.x &&
        x - 5 < a.x + a.width &&
        y > a.y &&
        y - 8 < a.y + a.height,
    );
  }
  update(time: number, dt: number) {
    if (!box.hidden) return;
    const h = this.hero;
    const dir = [
      ["KeyS", "ArrowDown"],
      ["KeyA", "ArrowLeft"],
      ["KeyD", "ArrowRight"],
      ["KeyW", "ArrowUp"],
    ].findIndex((pair) => pair.some((k) => keys.has(k)));
    if (dir >= 0) {
      this.facing = dir;
      const speed = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 126 : 74;
      const step = (Math.min(dt, 40) * speed) / 1000;
      const x = h.x + [0, -1, 1, 0][dir] * step,
        y = h.y + [1, 0, 0, -1][dir] * step;
      if (!this.blocked(x, y)) h.setPosition(x, y).setDepth(y);
    }
    h.setFrame(
      this.facing * 3 +
        (dir < 0 ? 0 : [0, 1, 0, 2][Math.floor(time / 115) % 4]),
    );
    const a = this.nearest();
    promptBox.hidden = !a;
    if (a) promptBox.textContent = "E · " + this.story[a.name].title;
    if (
      solved &&
      !ended &&
      h.y < this.areas.find((a) => a.name === "gate")!.y
    ) {
      ended = true;
      this.show("ending");
    }
  }
}
new Phaser.Game({
  type: Phaser.CANVAS,
  width: 400,
  height: 224,
  parent: "game",
  pixelArt: true,
  roundPixels: true,
  scene: Village,
  banner: false,
});
