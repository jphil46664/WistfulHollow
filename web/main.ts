import { world, point, solid, design, landscape, atlas } from "./village";
import { bedside } from "./prologue";
import { music } from "./music";
let intro = -1,
  mapOpen = false;
import {
  c,
  box,
  oval,
  label,
  ink,
  cream,
  coral,
  gold,
  teal,
  purple,
  rand,
  trees,
  animal,
  skyline,
  car,
  pan,
} from "./art";
import { shop } from "./art";
import type Chapters from "./public/chapters.json";
type Option = [string, () => void];
const el = (s: string) => document.querySelector<HTMLElement>(s)!;
const panel = el("article"),
  nav = el("nav"),
  hud = el("#hud"),
  hint = el("#hint"),
  keys = new Set<string>();
let chapters: typeof Chapters;
const sites = [
  "Mall",
  "Quick Bite",
  "Fairground",
  "Station",
  "Cinema",
  "Library",
  "Town Hall",
  "Arcade",
];
const names = () => [
  ...sites.slice(0, 4),
  ...chapters.slice(0, 4).map((a) => a.home),
  ...sites.slice(4),
  ...chapters.slice(4).map((a) => a.home),
  "Car",
];
const place = (i: number) => (i < 4 ? i : i + 4);
const length = 180;
const fresh = () => ({
  day: 0,
  time: length,
  x: 267,
  finds: [] as string[],
  y: 696,
  room: -1,
  inside: 0,
  found: false,
  done: false,
  heard: [] as boolean[],
  bag: [] as string[],
  bonus: false,
  finished: "",
  phase: "day",
  sheltered: false,
});
let s = fresh(),
  title = true,
  dir = 0,
  moving = false,
  flash = 0,
  notice = "",
  until = 0,
  clock = 0,
  actions: Option[] = [],
  sound = true,
  audio: AudioContext | undefined,
  storage = true;
const chapter = () => chapters[s.day];
const host = () => place(s.day) + 4;
const destination = () => (s.found ? host() : place(s.day));
const dist = (x: number, y: number) => Math.hypot(s.x - x, s.y - y);
const saveKey = "hollow.pan.1";
function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(s));
  } catch {
    storage = false;
  }
}
function tone(f: number, d = 0.55, delay = 0) {
  if (!audio || !sound) return;
  let a = audio,
    o = a.createOscillator(),
    g = a.createGain(),
    t = a.currentTime + delay;
  o.type = "triangle";
  o.frequency.value = f;
  o.connect(g);
  g.connect(a.destination);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.055, t + 0.07);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.start(t);
  o.stop(t + d);
}
function message(m: string) {
  notice = m;
  until = clock + 3300;
}
function chill() {
  flash = 1.5;
  [330, 311, 220, 165].forEach((v, i) => tone(v, 1.3, i * 0.3));
  message(
    [
      "“Stay.”",
      "A reed pipe. No breath between notes.",
      "“Clarice is just around the corner.”",
      "Hooves on the pavement.",
    ][Math.floor(Math.random() * 4)],
  );
}
function buttons(node: HTMLElement, list: Option[]) {
  actions = list;
  node.replaceChildren();
  list.forEach(([text, fn], i) => {
    let b = document.createElement("button");
    b.textContent = (node === nav ? "" : i + 1 + " · ") + text;
    b.onclick = () => {
      audio ??= new AudioContext();
      audio.resume();
      tone(294, 0.18);
      keys.clear();
      fn();
      b.blur();
    };
    node.append(b);
  });
}
function close() {
  mapOpen = false;
  panel.className = "";
  panel.hidden = true;
  actions = [];
  keys.clear();
  save();
}
function say(
  who: string,
  text: string,
  opts: Option[] = [["Continue", close]],
) {
  keys.clear();
  panel.hidden = false;
  hint.textContent = "";
  el("strong").textContent = who;
  el("p").textContent = text;
  buttons(el("article div"), opts);
  panel.scrollTop = 0;
}
function startPage() {
  mapOpen = false;
  intro = -1;
  panel.className = "";
  title = true;
  panel.hidden = true;
  nav.hidden = false;
  el("header").hidden = false;
  hud.textContent = hint.textContent = "";
  const opts: Option[] = [];
  try {
    const raw = localStorage.getItem(saveKey);
    if (raw)
      opts.push([
        "Continue",
        () => {
          s = JSON.parse(raw);
          if (!s.finds) {
            s.finds = [];
            if (s.room < 0) {
              s.x = 267;
              s.y = 696;
            }
          }
          if (s.room < 0 && solid(s.x, s.y)) {
            s.x = 267;
            s.y = 696;
          }
          play();
          if (s.finished) ending(s.finished);
          else if (s.phase === "night") night();
          else if (s.phase === "final") finale();
          else briefing();
        },
      ]);
  } catch {
    storage = false;
  }
  opts.push([
    "New journey",
    () => {
      if (opts.length > 2 && !confirm("Replace your current journey?")) return;
      s = fresh();
      play();
      beginIntro(false);
    },
  ]);
  opts.push(["Replay intro", () => beginIntro(true)]);
  buttons(nav, opts);
}
let preview = false;
function beginIntro(replay: boolean) {
  preview = replay;
  title = false;
  nav.hidden = el("header").hidden = true;
  hud.textContent = "";
  panel.className = "intro";
  const finish = () => {
    intro = -1;
    panel.className = "";
    if (replay) {
      startPage();
      return;
    }
    say(
      "Barnaby · Mile 107",
      "The engine dies under a sign promising ten thousand jobs. On the passenger seat, Clarice’s urn tips against the road atlas. I promised my wife I’d take her ashes back to her village.",
      [
        [
          "Lift the bonnet",
          () =>
            say(
              "A note under the wiper",
              "“Parts train comes in seven days. We’ll fix your car. Get indoors before six. If you hear pipes, keep walking. Especially if you hear someone you love.”",
              [["Enter town", briefing]],
            ),
        ],
      ],
    );
  };
  function page(n: number) {
    if (n >= world.intro.length) {
      finish();
      return;
    }
    intro = n;
    let [speaker, text, next] = world.intro[n];
    say(speaker, text, [
      [next, () => page(n + 1)],
      ["Skip", finish],
    ]);
  }
  page(0);
}
function play() {
  preview = false;
  title = false;
  nav.hidden = el("header").hidden = true;
  flash = until = 0;
  close();
}
function objective() {
  let a = chapter();
  return s.done
    ? "Take shelter at " + a.home
    : s.found
      ? "Help " + a.name + " at " + a.home
      : "Find the " + a.item + " · " + a.site;
}
function briefing() {
  let a = chapter();
  say(
    "Day " + (s.day + 1) + " · " + a.name + " / " + a.animal,
    objective() +
      ". " +
      (s.found
        ? a.clue
        : "“I’ll be at the " +
          a.home +
          ". Bring it back and you can stay upstairs tonight.”") +
      "\nFollow the gold marker. E at doors and sparkling objects. Return before 18:00. Reading pauses time.",
    [["Walk", close]],
  );
}
function journal() {
  if (title || !panel.hidden) return;
  say(
    "Field notes · " + (storage ? "Autosaved" : "Storage unavailable"),
    objective() +
      "\n" +
      (s.found
        ? chapter().clue
        : "Search the glowing fixtures. The nearest door marked EXIT leads outside.") +
      "\nKeepsakes · " +
      (s.bag.join(", ") || "None") +
      "\nStories heard · " +
      (chapters
        .filter((a, i) => s.heard[i])
        .map((a) => a.name)
        .join(", ") || "None") +
      "\nCurfew at 18:00. Hold Shift to run. M opens the village map. Look for gold stars.",
    [
      ["Back", close],
      ["Village map", mapGuide],
      ["Album", collection],
    ],
  );
}
function mapGuide() {
  mapOpen = true;
  panel.className = "map";
  hud.textContent = "";
  say("Mint · You     Gold · Goal and discoveries", "", [["Close map", close]]);
}
function collection() {
  const list = world.discoveries
    .filter((d) => s.finds.includes(d.id))
    .map((d) => d.reward || d.name);
  say(
    "Village album · " + list.length + " / " + world.discoveries.length,
    list.join("  ·  ") || "Look for gold stars near the paths.",
    [["Back", close]],
  );
}
function explore(i: number) {
  let d = world.discoveries[i];
  function finish() {
    if (!s.finds.includes(d.id)) {
      s.finds.push(d.id);
      save();
      tone(660);
      tone(880, 0.45, 0.18);
    }
    say(
      d.name,
      (d.thanks || d.more || d.text) +
        (d.reward ? "\nReceived · " + d.reward : ""),
    );
  }
  if (s.finds.includes(d.id)) {
    say(d.name, d.more || d.thanks || d.text);
    return;
  }
  if (d.needs) {
    let left = d.needs.filter((id) => !s.finds.includes(id));
    if (left.length) {
      say(
        d.name,
        d.text +
          "\nStill missing · " +
          left
            .map((id) => world.discoveries.find((v) => v.id === id)?.name)
            .join(", "),
      );
      return;
    }
  }
  if (d.choices) {
    say(
      d.name,
      d.text,
      d.choices.map((v, k): Option => [
        v,
        () => {
          if (k === d.answer) {
            tone(330);
            tone(990, 0.32, 0.2);
            tone(550, 0.4, 0.4);
            finish();
          } else
            say(
              d.name,
              d.kind === "well"
                ? "The bucket slips back into the dark."
                : "The clock whirs, then falls silent.",
              [
                ["Try again", () => explore(i)],
                ["Leave", close],
              ],
            );
        },
      ]),
    );
    return;
  }
  if (d.reply) {
    say(d.name, d.text, [
      [d.reply, finish],
      ["Leave", close],
    ]);
    return;
  }
  finish();
}
function work() {
  const a = chapter();
  if (s.done) {
    shelter();
    return;
  }
  const options: Option[] = [
    ["Keep exploring", close],
    ["Shelter without finishing", skip],
  ];
  if (!s.found) {
    say(
      a.name,
      "“Could you fetch my " +
        a.item +
        " from the " +
        a.site +
        "? I’ll leave the light on.”",
      options,
    );
    return;
  }
  say(a.home + " · " + a.name, a.clue + "\n" + a.puzzle, [
    ...a.options.map((o, i): Option => [
      o,
      () => {
        if (i !== a.answer) {
          s.time = Math.max(1, s.time - 4);
          say(
            a.name,
            "“Something’s off. Let’s check the clue again.” Eight seconds lost.",
            [["Try again", work], ...options],
          );
          return;
        }
        s.done = true;
        s.bag.push(a.item);
        save();
        tone(523);
        say(a.name, a.reward + "\nKept · " + a.item, [
          ["Stay the night", shelter],
          ["Keep exploring", close],
        ]);
      },
    ]),
    ...options,
  ]);
}
function skip() {
  say(
    "Leave the job unfinished?",
    "You’ll lose this keepsake and the road out may close.",
    [
      ["Go back", close],
      ["Stay anyway", shelter],
    ],
  );
}
function shelter() {
  s.phase = "night";
  s.sheltered = true;
  save();
  night();
}
function night() {
  const a = chapter();
  say("Night " + (s.day + 1) + " · " + a.name, a.opening, [
    [
      a.ask,
      () =>
        say(a.name, a.memory, [
          [
            a.follow,
            () =>
              say(a.name, a.secret, [
                ["Listen until dawn", () => advance(true)],
              ]),
          ],
          ["Say goodnight", () => advance(false)],
        ]),
    ],
    [
      a.avoid,
      () =>
        say(
          a.name,
          "“I suppose.” The kettle whistles for a long time. Neither of us gets up.",
          [["Sleep", () => advance(false)]],
        ),
    ],
  ]);
}
function advance(heard: boolean) {
  s.heard.push(heard);
  s.sheltered = false;
  if (s.day === 6) {
    s.phase = "final";
    save();
    finale();
    return;
  }
  const p = point(host());
  s = {
    ...fresh(),
    finds: s.finds,
    x: p.x,
    y: p.y + 23,
    day: s.day + 1,
    heard: s.heard,
    bag: s.bag,
  };
  save();
  briefing();
}
function finale() {
  if (s.bag.length !== 7 || s.heard.filter(Boolean).length !== 7) {
    ending("The Trapped Traveler");
    return;
  }
  say(
    "Pan · The last crossing",
    "Clarice stands in the road, exactly as she was before she fell ill. A flute holds a single note. Behind her, a horned shadow opens its hands.",
    [
      ["Carry the memories forward", () => ending("The Echo’s Embrace")],
      ["Break the spell", () => fight(0)],
    ],
  );
}
function fight(i: number) {
  if (i === 7) {
    ending("The Spectral Standoff");
    return;
  }
  const a = chapters[i];
  say(
    "Pan · " + (i + 1) + " / 7",
    "“Give me " +
      a.symbol +
      " and I’ll give you yesterday.”\nWhich keepsake holds " +
      a.name +
      "’s memory?",
    [1, 3, 5].map((_, j): Option => {
      let k = (i + ((j + i) % 3)) % 7;
      return [
        s.bag[k],
        () => {
          if (k === i) {
            tone(440 + 55 * i);
            fight(i + 1);
          } else {
            chill();
            say(
              "A false note",
              "The shadow bends closer. Think of " + a.home + ".",
              [["Stand firm", () => fight(i)]],
            );
          }
        },
      ];
    }),
  );
}
function ending(name: string) {
  s.finished = name;
  save();
  say(
    name,
    name.includes("Trapped")
      ? "The engine starts. At the bend I pass the welcome sign. Then again. Years later, a stranger knocks at my little garage. “Parts train comes in seven days,” I tell her. I can’t remember how I know.\n" +
          s.bag.length +
          "/7 tasks · " +
          s.heard.filter(Boolean).length +
          "/7 stories"
      : name.includes("Embrace")
        ? "I let the tune finish. Pan is every tomorrow we once imagined. I leave a pinch of Clarice’s ashes in the reeds and drive on with the rest. On the road to her village I hear seven voices, and for once I let them fade."
        : "Seven keepsakes strike seven notes against his tune. The horns dissolve into branches. At six the doors open. Hazel sets tables on the pavement. As I drive Clarice home, the town sees its first evening in years.",
    [["Return to title", startPage]],
  );
}
const roomId = () => (s.room === 8 ? 0 : s.room);
const positions = [
  [74, 99],
  [237, 99],
  [402, 99],
  [74, 184],
  [237, 184],
  [402, 184],
];
const spots = () =>
  positions.map(([x, y], i) => ({
    x: x + (roomId() === 3 ? Math.round(Math.sin(s.inside * 0.5 + i) * 24) : 0),
    y,
  }));
function target() {
  let k = [2, 3, 1, 5, 0, 4, 2, 1][roomId()];
  if (s.room === 8) return s.inside >= 12 ? 4 : -1;
  if (s.room === 0 && s.inside >= 12) return -1;
  if ([3, 5].includes(s.room)) return (k + Math.floor(s.inside / 12) * 5) % 6;
  return k;
}
function near() {
  if (s.room < 0) {
    const j = world.discoveries.findIndex(
      (d) =>
        dist(d.x, d.y) < 26 &&
        (!s.finds.includes(d.id) || !["card", "flower"].includes(d.kind)),
    );
    if (j >= 0) return j + 16;
  }

  if (s.room < 0)
    return (
      Array.from({ length: 16 }, (_, i) => i).find((i) => {
        let p = point(i);
        return dist(p.x, p.y) < 34;
      }) ?? -1
    );
  if (dist(240, 249) < 34) return 6;
  if ((s.room === 0 || s.room === 8) && dist(454, 143) < 30) return 7;
  if (s.room === 7 && dist(30, 143) < 28) return 8;
  return spots().findIndex(
    (p) => Math.abs(p.x - s.x) < 40 && Math.abs(p.y - s.y) < 30,
  );
}
function door(i: number) {
  if (i === 15) {
    say(
      "The breakdown",
      "A new note on the windscreen. “Parts due in " +
        (7 - s.day) +
        " days.” Clarice’s urn is still buckled in.",
    );
    return;
  }
  if (i === host()) {
    work();
    return;
  }
  if (i % 8 >= 4) {
    let k = i < 8 ? i - 4 : i - 8,
      a = chapters[k];
    say(
      a.name + " · " + a.animal,
      k < s.day
        ? s.heard[k]
          ? a.secret
          : a.opening
        : "“Tonight you’re expected at the " +
            chapter().home +
            ". Come see me on day " +
            (k + 1) +
            ". Pan knows the order.”",
    );
    return;
  }
  s.room = i < 4 ? i : i - 4;
  s.x = 240;
  s.y = 237;
  s.inside = 0;
  save();
  message(
    s.room === s.day
      ? "Find the " + chapter().item
      : "Explore · " + sites[s.room],
  );
}
function interact() {
  const i = near();
  if (i < 0) {
    message("Move closer · E to interact");
    return;
  }
  if (s.room < 0) {
    if (i >= 16) explore(i - 16);
    else door(i);
    return;
  }
  if (i === 6) {
    let p = point(place(roomId()));
    s.room = -1;
    s.x = p.x;
    s.y = p.y + 24;
    save();
    return;
  }
  if (i === 7) {
    s.room = s.room === 8 ? 0 : 8;
    s.x = 420;
    s.y = 137;
    save();
    return;
  }
  if (i === 8) {
    if (!s.bag.length) {
      say(
        "Staff only",
        "The latch needs something thin. Finish a job to open the back room.",
      );
      return;
    }
    if (s.bonus) {
      message("The clock is empty.");
      return;
    }
    s.bonus = true;
    s.time += 30;
    save();
    say(
      "Behind the arcade",
      "I slip a keepsake under the latch. A child in a paper crown winds the clock back. “One more game.”\n+60 seconds until curfew.",
    );
    return;
  }
  if (s.room === 7) {
    say(
      "Player two",
      "A child’s initials blink on the high score board. The other joystick moves toward me. A door behind the machines reads STAFF ONLY.",
    );
    return;
  }
  if (roomId() !== s.day || s.found) {
    say(
      sites[roomId()],
      [
        "A receipt for a shop that never opened.",
        "Two cups. Both hot.",
        "My reflection is still walking.",
        "“Final departure delayed.”",
        "There’s a seat reserved for Clarice.",
        "Someone’s underlined my name.",
        "A motion to abolish tomorrow.",
      ][roomId()],
    );
    return;
  }
  if (i === target()) {
    s.found = true;
    save();
    tone(660);
    say(
      "Found · " + chapter().item,
      chapter().clue +
        "\nReturn to " +
        chapter().home +
        ". Use the exit at the bottom.",
    );
    return;
  }
  let t = target();
  message(
    t < 0
      ? s.room === 8
        ? "The tin is still downstairs"
        : "Taken upstairs · stairs on the right"
      : "A trail leads to the " +
          (t < 3 ? "upper " : "lower ") +
          ["left", "middle", "right"][t % 3] +
          " fixture.",
  );
}
function barriers() {
  if (s.room === 5)
    return [
      { x: 140, y: 122 },
      { x: 195, y: 122 },
      { x: 302, y: 155 },
      { x: 357, y: 155 },
      { x: 80, y: 217 },
      { x: 385, y: 75 },
    ];
  if (s.room === 2)
    return [154, 324].map((x, i) => ({
      x,
      y: 133 + Math.round(42 * Math.sin(s.inside + i * 3)),
    }));
  if (s.room === 6 && s.inside > 12)
    return [153, 315].map((x) => ({ x, y: 140 }));
  return [];
}
function blocked(x: number, y: number) {
  if (s.room >= 0)
    return (
      x < 12 ||
      x > 468 ||
      y < 62 ||
      y > 256 ||
      spots().some(
        (p) =>
          Math.abs(x - p.x) < 30 &&
          y > p.y - 16 &&
          y < p.y + 6 &&
          !(Math.abs(s.x - p.x) < 30 && s.y > p.y - 16 && s.y < p.y + 6),
      ) ||
      barriers().some(
        (p) =>
          Math.abs(x - p.x) < 29 &&
          Math.abs(y - p.y) < 9 &&
          !(Math.abs(s.x - p.x) < 29 && Math.abs(s.y - p.y) < 9),
      )
    );
  return solid(x, y);
}
function street(t: number) {
  const camX = Math.round(Math.min(480, Math.max(0, s.x - 240))),
    camY = Math.round(Math.min(450, Math.max(0, s.y - 135)));
  c.save();
  c.translate(-camX, -camY);
  landscape(t, s.finds, s.time);
  for (let i = 0; i < 16; i++) {
    let { x, y } = point(i);
    if (i === destination())
      label("▼", x, y + 12 + Math.sin(t * 0.005) * 2, gold, 13);
    if (i === host()) animal(s.day + 1, x + 27, y + 13);
  }
  animal(0, s.x, s.y, moving ? Math.sign(Math.sin(t * 0.018)) : 0, dir);
  c.restore();
  const p = point(destination()),
    dx = p.x - s.x,
    dy = p.y + 12 - s.y;
  if (Math.hypot(dx, dy) > 42) {
    let a = Math.atan2(dy, dx);
    c.save();
    c.translate(
      s.x - camX + Math.cos(a) * 28,
      s.y - camY - 12 + Math.sin(a) * 28,
    );
    c.rotate(a);
    for (let j = 0; j < 6; j++) box(j, j - 5, 1, 11 - 2 * j, gold);
    c.restore();
  }
}
function room(t: number) {
  let r = roomId(),
    k = [teal, coral, gold, cream, "#ed7298", "#a1b76c", "#fcae75", "#91baff"][
      r
    ];
  box(0, 0, 480, 270, ink);
  for (let j = 0; j < 14; j++)
    for (let i = 0; i < 25; i++)
      box(i * 20, j * 18 + 45, 19, 17, (i + j) % 2 ? "#48354e" : "#553b57");
  for (let i = 0; i < 16; i++) {
    box(i * 30, 0, 26, 46, purple);
    box(i * 30 + 2, 38, 22, 2, k);
  }
  label(
    sites[r].toUpperCase() + (r === 0 ? (s.room === 8 ? " · II" : " · I") : ""),
    240,
    38,
    k,
    12,
  );
  box(
    0,
    45,
    480,
    218,
    [
      "#3f847c44",
      "#db6a5544",
      "#407c5266",
      "#50475e55",
      "#220d2988",
      "#79483355",
      "#827a6655",
      "#572bb955",
    ][r],
  );
  if (r === 4) {
    for (let i = 0; i < 60; i++)
      box(i * 8, 0, 8, 50, i % 2 ? "#8e3650" : "#64203c");
    box(140, 0, 200, 46, cream);
    label("FEATURE · 19:00", 240, 39, ink, 10);
  }
  if (r === 3) {
    for (let x = 0; x < 480; x += 14) box(x, 123, 6, 33, ink);
    for (let y of [125, 148]) box(0, y, 480, 3, "#b79780");
  }
  if (r === 0 || r === 6) {
    box(206, 46, 68, 220, ink);
    box(209, 46, 62, 220, r ? "#86344e" : "#306062");
    for (let y = 53; y < 260; y += 12) {
      box(212, y, 2, 5, gold);
      box(266, y, 2, 5, gold);
    }
  }
  if (r === 2) {
    for (let x = 0; x < 480; x += 8) {
      let y = 45 + Math.round(11 * Math.sin(x / 34));
      box(x, y, 8, 1, ink);
      oval(x, y + 3, 2, 2, x % 3 ? gold : coral);
    }
  }
  for (let i = 0; i < 170; i++)
    box(rand(i) * 480, rand(i + 15) * 220 + 45, 4, 1, "#291e3944");
  for (const [i, p] of spots().entries()) {
    let { x, y } = p;
    box(x - 26, y - 28, 52, 30, ink);
    box(x - 24, y - 26, 48, 21, purple);
    if (r === 5 || r === 0) {
      for (let j = 0; j < 11; j++)
        box(
          x - 22 + j * 4,
          y - 22 + rand(i + j) * 6,
          3,
          15,
          [k, coral, cream, "#387578"][j % 4],
        );
      box(x - 22, y - 8, 44, 3, ink);
    }
    if (r === 1 && s.inside > 12)
      label(["TWO FRIES", "NEXT!", "NO ICE"][i % 3], x, y - 28, cream, 7);
    if (r === 1 || r === 4) {
      box(x - 24, y - 24, 48, 16, "#a34155");
      box(x - 24, y - 10, 48, 4, coral);
      if (r === 1) {
        oval(x, y - 9, 11, 4, cream);
        oval(x, y - 10, 8, 2, gold);
      }
    }
    if (r === 2) {
      oval(x, y - 23, 19, 16, coral);
      for (let j = 0; j < 8; j++) {
        let a = t * 0.001 + j * 0.785;
        oval(x + Math.cos(a) * 15, y - 23 + Math.sin(a) * 13, 3, 3, k);
      }
      oval(x, y - 23, 6, 6, ink);
    }
    if (r === 3) {
      box(x - 8, y - 35, 16, 10, ink);
      box(x - 21, y - 25, 42, 19, "#974d46");
      for (let u of [-13, 13]) box(x + u, y - 26, 3, 21, gold);
    }
    if (r === 6)
      for (let j = 0; j < 4; j++) {
        box(x - 19 + j * 9, y - 24, 8, 14, cream);
        box(x - 18 + j * 9, y - 22, 5, 2, ink);
      }
    if (r === 7) {
      box(x - 21, y - 36, 42, 25, ink);
      label("INSERT", x, y - 20, teal);
      box(x - 16, y - 8, 30, 2, coral);
    }
    if (s.day === r && !s.found)
      label("✦", x, y - 39 + Math.sin(i + t * 0.004) * 2, gold, 13);
  }
  for (let p of barriers()) {
    box(p.x - 24, p.y - 8, 48, 11, ink);
    for (let i = 0; i < 6; i++) box(p.x - 23 + i * 8, p.y - 7, 4, 8, k);
  }
  for (let i = 0; i < 5; i++) {
    let x = 43 + i * 94 + Math.sin(t * 0.001 + i) * 35,
      y = 144 + Math.sin(t * 0.0015 + i * 4) * 70;
    c.save();
    c.globalAlpha = 0.38;
    c.translate(x, y);
    if (r === 7 || r === 2) c.scale(0.7, 0.7);
    oval(0, -18, 7, 8, teal);
    box(-7, -12, 15, 12, teal);
    box(-4, -19, 2, 2, ink);
    box(3, -19, 2, 2, ink);
    c.restore();
    if (
      panel.hidden &&
      [1, 6].includes(r) &&
      s.inside > 12 &&
      dist(x, y) < 15 &&
      clock > until
    ) {
      s.time -= 3;
      message("Lost in the crowd · −6 seconds");
      tone(96);
    }
  }
  animal(0, s.x, s.y, moving ? Math.sign(Math.sin(t * 0.018)) : 0, dir);
  if (r === 4 && s.inside > 12 && !s.found) {
    let g = c.createRadialGradient(s.x, s.y, 15, s.x, s.y, 84);
    g.addColorStop(0, "#09071b00");
    g.addColorStop(1, "#09071bf5");
    c.fillStyle = g;
    c.fillRect(0, 0, 480, 270);
  }
  label("↓ EXIT", 240, 264, gold);
  if (r === 0) label(s.room === 8 ? "↓ I" : "↑ II", 454, 144, gold, 12);
  if (r === 7) label("STAFF", 27, 145);
}
function frame(t: number) {
  const dt = Math.max(0, Math.min(0.1, (t - clock) / 1000));
  clock = t;
  music(
    audio,
    sound,
    intro >= 4 ? "silence" : intro >= 0 || title ? "soft" : s.phase,
    !title && intro<0 ? Math.min(1, Math.max(0, 1 - s.time / 80)) : 0,
  );
  if (intro >= 0) {
    bedside(t, intro);
    requestAnimationFrame(frame);
    return;
  }
  if (mapOpen) {
    let p = s.room < 0 ? s : point(place(roomId()));
    atlas(p.x, p.y, destination(), names(), s.finds);
    requestAnimationFrame(frame);
    return;
  }

  if (title) {
    skyline(t);
    requestAnimationFrame(frame);
    return;
  }
  if (panel.hidden && !document.hidden) {
    let d = [
      ["s", "arrowdown"],
      ["a", "arrowleft"],
      ["d", "arrowright"],
      ["w", "arrowup"],
    ].findIndex((pair) => pair.some((k) => keys.has(k)));
    moving = d >= 0;
    if (moving) {
      dir = d;
      let step = dt * (keys.has("shift") ? 146 : 82);
      let x = s.x + [0, -1, 1, 0][d] * step,
        y = s.y + [1, 0, 0, -1][d] * step;
      if (!blocked(x, y)) {
        s.x = x;
        s.y = y;
      }
    }
    let before = s.time;
    s.time -= dt / 2;
    if (s.room >= 0) {
      const was = s.inside;
      s.inside += dt;
      if (was < 12 && s.inside >= 12 && roomId() < 7 && !s.found)
        message(chapters[roomId()].hazard);
    }
    flash = Math.max(0, flash - dt);
    if (Math.floor(before / 4) !== Math.floor(s.time / 4)) {
      save();
      tone(73, 0.95);
    }
    const interval = 27 - s.day * 3;
    if (Math.floor(before / interval) !== Math.floor(s.time / interval))
      chill();
    if (s.time <= 0) {
      s.time = 0;
      chill();
      say(
        "18:00 · Curfew",
        "The street folds back on itself. Something walks beside me on two hooves. I wake with grass in my mouth and a whole night missing.",
        [
          [
            "Retry this day",
            () => {
              s = {
                ...fresh(),
                finds: s.finds,
                day: s.day,
                bag: s.done ? s.bag.slice(0, -1) : s.bag,
                heard: s.heard,
              };
              save();
              briefing();
            },
          ],
          ["Accept the lost night", () => advance(false)],
        ],
      );
    }
  }
  if ((s.finished && s.finished.includes("Trapped")) || s.phase === "day") {
    if (s.room < 0) street(t);
    else room(t);
    box(
      0,
      0,
      480,
      270,
      "rgba(39,14,62," + Math.max(0, 0.58 - s.time / 145) + ")",
    );
    if (flash > 0) {
      c.save();
      c.globalAlpha = Math.min(1, flash);
      pan(500 - 340 * flash, 110);
      for (let i = 0; i < 42; i++)
        box(
          (rand(i) * 480 + flash * 400) % 480,
          rand(i + 8) * 270,
          14,
          1,
          "#ffecbe88",
        );
      c.restore();
    }
  } else if (s.phase === "night") {
    box(0, 0, 480, 270, ink);
    for (let j = 0; j < 20; j++) box(0, j * 12, 480, 11, "#36233a");
    box(180, 10, 120, 88, ink);
    box(184, 13, 112, 80, "#3b4665");
    oval(265, 35, 13, 13, cream);
    if (t % 7000 < 1300) pan(223, 60);
    box(239, 12, 4, 82, ink);
    box(182, 56, 114, 4, ink);
    c.save();
    c.scale(2, 2);
    animal(0, 82, 60, 0, 2);
    animal(s.day + 1, 158, 60, 0, 1);
    c.restore();
    box(180, 106, 120, 13, "#aa5c46");
    box(236, 95, 8, 11, cream);
    oval(240, 91, 2, 4, gold);
  } else {
    skyline(t);
    if (!s.finished) pan(285, 161);
  }
  const i = near(),
    m = 1080 - Math.round(s.time * 3);
  hud.textContent =
    s.phase === "day" && !s.finished
      ? "D" +
        (s.day + 1) +
        " / 7　" +
        String(Math.floor(m / 60)).padStart(2, "0") +
        ":" +
        String(m % 60).padStart(2, "0") +
        "　" +
        objective() +
        (s.time < 30 ? " · HURRY" : "")
      : "";
  hint.textContent = !panel.hidden
    ? ""
    : clock < until
      ? notice
      : i < 0
        ? ""
        : s.room < 0
          ? "E · " +
            (i >= 16
              ? world.discoveries[i - 16].name
              : i === host()
                ? chapter().name
                : i === 15
                  ? "Car"
                  : i % 8 < 4
                    ? "Enter"
                    : "Visit")
          : ["E · Exit", "E · Stairs", "E · Staff room"][i - 6] || "E · Search";
  requestAnimationFrame(frame);
}
window.onkeydown = (e) => {
  let k = e.key.toLowerCase();
  if (k.startsWith("arrow")) e.preventDefault();
  if (e.repeat) return;
  if (k === "m" && !title && panel.hidden) {
    mapGuide();
    return;
  }
  if (k === "j") {
    journal();
    return;
  }
  if (!panel.hidden || title) {
    let idx = Number(k) - 1;
    if (k === "enter" || k === "e") idx = 0;
    if (idx >= 0 && idx < actions.length)
      (title ? nav : el("article div")).querySelectorAll("button")[idx].click();
    return;
  }
  if (k === "e") interact();
  else keys.add(k);
};
window.onkeyup = (e) => keys.delete(e.key.toLowerCase());
window.onblur = () => keys.clear();
window.onpagehide = () => {
  if (!title && !preview) save();
};
el("#journal").onclick = journal;
el("#sound").onclick = () => {
  sound = !sound;
  el("#sound").textContent = sound ? "Sound on" : "Muted";
  if (sound) tone(440);
};
el("#menu").onclick = () => {
  if (!title) {
    if (!preview) save();
    startPage();
  }
};
Promise.all([
  fetch("./chapters.json").then((r) => r.json()),
  fetch("./village.json").then((r) => r.json()),
  ...trees.map((im) => im.decode()),
]).then(([data, layout]) => {
  chapters = data;
  design(layout, names());
  startPage();
  requestAnimationFrame(frame);
});
