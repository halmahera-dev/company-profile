// Draws the software engine of the home scroll story: five modules on four corner posts.
// Run from apps/web: node scripts/build-software-engine.mjs
import { readFileSync, writeFileSync } from "node:fs";

import * as k from "../src/components/iso/iso-kit.ts";

const VW = 700,
  VH = 730,
  B = { x: -70, y: -70, w: 140, d: 140, r: 9 },
  POST = 11;
const SPREAD = 40; // how far each module moves apart, in world units
const HS = [37, 31, 31, 25, 0]; // module heights: database, queue, cache, logic, interface
const Z = [0];
HS.slice(0, 4).forEach((h) => Z.push(Z.at(-1) + h));
const top = Z[4] + 10,
  mid = 2;
const lo = -9 - SPREAD * mid,
  hi = top + SPREAD * (4 - mid);
const P = k.fitProjection(k.boxCorners(B, lo, hi), 480, VH, { pad: 16 });
const S = k.solidSvg,
  L = k.lineSvg,
  D = k.dotsSvg,
  at = (p) => k.iso(p, P);
const near = (a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P);
const posts = k.corners(B, POST).sort(near); // back first, front last
const paint = (items) =>
  items
    .sort((a, b) => a.k - b.k)
    .map((i) => i.s)
    .join("");
const put = (x, y, s, bias = 0) => ({ k: k.depthOf([x, y, 0], P) + bias, s });

function tray(h, tone = "mid") {
  // the plate every module sits on
  const o = [S(k.slabOf(B, 0, h, P, 9, 1), { tone })];
  o.push(L(k.planOutline(k.insetPlan(B, 4), h, P), { tone: "lo" }));
  const vents = [];
  for (let i = 0; i < 9; i++) vents.push(-32 + i * 8);
  if (h > 4)
    o.push(
      L(vents.map((x) => k.segment([x, B.y + B.d, h * 0.3], [x, B.y + B.d, h * 0.7], P)).join(""), {
        tone: "lo",
      }),
      D(
        vents.flatMap((x) => [at([x, B.y + B.d, h * 0.3]), at([x, B.y + B.d, h * 0.7])]),
        { size: 0.35, tone: "lo" },
      ),
    );
  const port = [-26, -14, 14, 26]; // connectors on the other visible side
  if (h > 4)
    for (const y of port)
      o.push(
        L(
          [
            [y - 4, h * 0.28],
            [y + 4, h * 0.28],
            [y + 4, h * 0.74],
            [y - 4, h * 0.74],
            [y - 4, h * 0.28],
          ]
            .map(
              ([yy, z], i) =>
                (i ? "L" : "M") +
                at([B.x + B.w, yy, z])
                  .map((n) => n.toFixed(1))
                  .join(" "),
            )
            .join(""),
          { tone: "lo" },
        ),
      );
  return o.join("");
}
function post([x, y], z, h) {
  return (
    S(k.cylinder(x, y, 5.2, z, 2, P, 24), { tone: "lo" }) +
    S(k.cylinder(x, y, 3.6, z + 2, h - 4, P, 20), { tone: "mid", crease: "none" }) +
    L([0.3, 0.5, 0.7].map((f) => k.sideArc(x, y, 3.6, z + h * f, P, 12)).join(""), { tone: "lo" }) +
    S(k.cylinder(x, y, 5.2, z + h - 2, 2, P, 24, 0.4), { tone: "mid" }) +
    L(k.ring(x, y, 2.2, z + h, P, 16), { tone: "lo" })
  );
}
const withPosts = (h, z, items) =>
  paint([
    ...posts.map((p, i) => put(p[0], p[1], post(p, z, h - z), i === 0 ? -50 : i === 3 ? 50 : 0)),
    ...items,
  ]);

/* 1 database: three platters on a spindle, with a reading arm */
function database() {
  const o = [`<path class="iso-halo" d="${k.haloOf(B, -9, 9, P)}"/>`],
    cx = -6,
    cy = -4,
    R = 45;
  for (const [x, y] of k.corners(B, 18).sort(near))
    o.push(
      S(k.cylinder(x, y, 8, -9, 2, P, 28), { tone: "lo" }),
      S(k.cylinder(x, y, 6.4, -7, 7, P, 28), { tone: "mid" }),
    );
  o.push(tray(9));
  let d = S(k.cylinder(cx, cy, 49, 9, 1.6, P, 72), { tone: "lo" });
  [0, 1, 2].forEach((i) => {
    const z = 12.6 + i * 6.4;
    d +=
      S(k.cylinder(cx, cy, 13, z - 2, 2, P, 32), { tone: "lo" }) +
      S(k.cylinder(cx, cy, R, z, 2.4, P, 72, 0.5), { tone: i === 2 ? "hi" : "mid", crease: "lo" });
    if (i === 2)
      d +=
        L([19, 24, 29, 34, 39].map((r) => k.ring(cx, cy, r, z + 2.4, P, 72)).join(""), {
          tone: "faint",
        }) + L(k.ring(cx, cy, 31.5, z + 2.4, P, 72), { tone: "lit" });
  });
  const zt = 12.6 + 12.8 + 2.4;
  d +=
    `<path class="iso-line" data-tone="hi" data-e="mark" d=""/>` +
    S(k.cylinder(cx, cy, 13, zt, 2.6, P, 40, 0.5), { tone: "mid" }) +
    S(k.cylinder(cx, cy, 6, zt + 2.6, 1.6, P, 28), { tone: "mid" });
  d += D(
    [0, 1, 2, 3, 4, 5].map((i) =>
      at([
        cx + Math.cos((i * Math.PI) / 3) * 9.6,
        cy + Math.sin((i * Math.PI) / 3) * 9.6,
        zt + 2.6,
      ]),
    ),
    { size: 0.6, tone: "mid" },
  );
  const px = 49,
    py = 44; // arm pivot, front right
  const arm =
    S(k.cylinder(px, py, 9, 9, 12, P, 36), { tone: "mid" }) +
    L(k.knurl(px, py, 9, 10, 20, 44, P), { tone: "lo" }) +
    S(k.cylinder(px, py, 6, 21, 8.6, P, 28), { tone: "mid" }) +
    `<g data-e="arm"></g>` +
    S(k.cylinder(px, py, 4.4, 31.6, 2, P, 24, 0.4), { tone: "hi", crease: "lo" }) +
    D([at([px, py, 33.6])], { size: 0.7, tone: "hi" });
  o.push(withPosts(HS[0], 9, [put(cx, cy, d), put(px, py, arm, 8)]));
  return o.join("");
}
const armD = (swing) => {
  const px = 49,
    py = 44,
    a = Math.PI + 0.72 + swing,
    ux = Math.cos(a),
    uy = Math.sin(a),
    n = (l, w) => [px + ux * l - uy * w, py + uy * l + ux * w];
  return k.extrude(
    [n(-9, -5), n(6, -4.4), n(44, -1.4), n(44, 1.4), n(6, 4.4), n(-9, 5)],
    29.6,
    2,
    P,
    { bevel: 0.3 },
  );
};

/* 2 queue: a belt that carries slow work, one box after another */
function queue() {
  const o = [tray(6)],
    belt = { x: -56, y: -17, w: 112, d: 34, r: 5 };
  let d =
    S(k.slabOf({ x: -46, y: -12, w: 92, d: 24, r: 2 }, 6, 4, P, 3), { tone: "lo" }) +
    S(k.slabOf(belt, 10, 5, P, 8, 0.5), { tone: "mid" });
  const slats = [];
  for (let x = -48; x <= 48; x += 6) slats.push(k.lineOnTop([x, -17], [x, 17], 15, P));
  d += L(slats.join(""), { tone: "faint" });
  d += S(k.slabOf({ x: -50, y: -21, w: 100, d: 3.4, r: 1 }, 6, 12, P, 3, 0.3), { tone: "mid" });
  const boxes = [0, 1, 2, 3, 4].map((i) => {
    const b = { x: -53 + i * 24 - 8, y: -8, w: 16, d: 16, r: 1.2 };
    return (
      `<g data-e="box${i}">` +
      S(k.slabOf(b, 15, 11, P, 3, 0.4), { tone: i === 2 ? "hi" : "hi", crease: "lo" }) +
      L(
        k.lineOnTop([b.x, -1.4], [b.x + 16, -1.4], 26, P) +
          k.lineOnTop([b.x, 1.4], [b.x + 16, 1.4], 26, P) +
          k.segment([b.x + 16, -1.4, 26], [b.x + 16, -1.4, 21], P) +
          k.segment([b.x + 16, 1.4, 26], [b.x + 16, 1.4, 21], P) +
          k.segment([b.x + 16, -1.4, 21], [b.x + 16, 1.4, 21], P),
        { tone: "lit" },
      ) +
      `</g>`
    );
  });
  d +=
    boxes.join("") +
    S(k.slabOf({ x: -50, y: 17.6, w: 100, d: 3.4, r: 1 }, 6, 6, P, 3, 0.3), { tone: "mid" }) +
    D(
      [-44, -22, 0, 22, 44].map((x) => at([x, 21, 9])),
      { size: 0.7, tone: "mid" },
    );
  const motor =
    S(k.cylinder(26, 42, 11, 6, 13, P, 40, 0.5), { tone: "mid" }) +
    L(k.knurl(26, 42, 11, 8, 17, 52, P), { tone: "lo" }) +
    S(k.cylinder(26, 42, 4, 19, 3, P, 24), { tone: "hi", crease: "lo" }) +
    L(k.ring(26, 42, 7.6, 19, P, 32), { tone: "lo" });
  const ctl = { x: -44, y: 34, w: 38, d: 18, r: 2 },
    c =
      S(k.slabOf(ctl, 6, 6, P, 4, 0.5), { tone: "mid" }) +
      L(k.planOutline(k.insetPlan(ctl, 3), 12, P, 3), { tone: "lo" }) +
      D(k.dotGrid(-38, 40, 6, 2, 5, 12, P), { size: 0.7, tone: "mid" });
  const buf = [-40, -22, -4, 14, 32]
    .map(
      (x) =>
        S(k.cylinder(x + 4, -44, 6, 6, 14, P, 28, 0.5), { tone: "mid" }) +
        L(k.sideArc(x + 4, -44, 6, 17, P, 14), { tone: "lo" }) +
        L(
          k.lineOnTop([x + 1.5, -44], [x + 6.5, -44], 20, P) +
            k.lineOnTop([x + 4, -46.5], [x + 4, -41.5], 20, P),
          { tone: "lo" },
        ),
    )
    .join("");
  o.push(
    withPosts(HS[1], 6, [
      put(0, -44, buf, -20),
      put(0, 0, d),
      put(26, 42, motor, 6),
      put(-25, 43, c, 6),
    ]),
  );
  return o.join("");
}

/* 3 cache: rows of memory sticks, with one answer already waiting */
function cache() {
  const o = [tray(6)],
    items = [];
  for (let i = 0; i < 8; i++) {
    const x = -47 + i * 12.6,
      hit = i === 5,
      h = 17,
      b = { x, y: -46, w: 4, d: 92, r: 0.8 },
      rail = { x: x - 1.6, y: -49, w: 7.2, d: 98, r: 1 };
    let s =
      S(k.slabOf(rail, 6, 3, P, 3), { tone: "lo" }) +
      (hit ? `<g data-e="hit">` : "") +
      S(k.slabOf(b, 8, h, P, 2, 0.3), { tone: hit ? "hi" : "mid", crease: "lo", lit: hit });
    const f = x + 4,
      chips = [];
    for (let c = 0; c < 6; c++) {
      const y0 = -42 + c * 14.4;
      chips.push(
        [
          [y0, 13],
          [y0 + 10, 13],
          [y0 + 10, 22],
          [y0, 22],
          [y0, 13],
        ]
          .map(
            ([y, z], n) =>
              (n ? "L" : "M") +
              at([f, y, z])
                .map((v) => v.toFixed(1))
                .join(" "),
          )
          .join(""),
      );
    }
    s += L(chips.join(""), { tone: hit ? "lit" : "lo" }) + (hit ? "</g>" : "");
    items.push(put(x, 0, s));
  }
  items.sort((a, b) => a.k - b.k);
  o.push(withPosts(HS[2], 6, [put(0, 0, items.map((i) => i.s).join(""))]));
  return o.join("");
}

/* 4 logic: one large chip that decides, and everything that feeds it */
function logic() {
  const o = [tray(5)],
    tr = [];
  const chip = { x: -23, y: -23, w: 46, d: 46, r: 2 };
  for (let i = 0; i < 8; i++) {
    const v = -17.5 + i * 5,
      e = 38 + (i % 3) * 6;
    tr.push(
      k.onTop(
        [
          [v, 23],
          [v, 30],
          [v + (i - 3.5) * 1.6, 36],
          [v + (i - 3.5) * 1.6, e],
        ],
        5,
        P,
      ),
      k.onTop(
        [
          [23, v],
          [30, v],
          [36, v + (i - 3.5) * 1.6],
          [e, v + (i - 3.5) * 1.6],
        ],
        5,
        P,
      ),
      k.onTop(
        [
          [-23, v],
          [-30, v],
          [-36, v + (i - 3.5) * 1.6],
          [-e, v + (i - 3.5) * 1.6],
        ],
        5,
        P,
      ),
      k.onTop(
        [
          [v, -23],
          [v, -30],
          [v + (i - 3.5) * 1.6, -36],
          [v + (i - 3.5) * 1.6, -e],
        ],
        5,
        P,
      ),
    );
  }
  o.push(L(tr.join(""), { tone: "lo" }));
  const vias = [];
  for (let i = 0; i < 8; i++) {
    const v = -17.5 + i * 5,
      e = 38 + (i % 3) * 6,
      w = v + (i - 3.5) * 1.6;
    vias.push(at([w, e, 5]), at([e, w, 5]), at([-e, w, 5]), at([w, -e, 5]));
  }
  o.push(D(vias, { size: 0.9, tone: "mid" }));
  const pins = [];
  for (let i = 0; i < 12; i++) {
    const v = -19 + i * 3.45;
    pins.push(k.lineOnTop([v, 23], [v, 26.4], 5, P), k.lineOnTop([23, v], [26.4, v], 5, P));
  }
  let c =
    S(k.slabOf(chip, 5, 6, P, 4, 0.7), { tone: "hi", crease: "lo" }) +
    L(pins.join(""), { tone: "mid" });
  const die = { x: -13, y: -13, w: 26, d: 26, r: 1.5 };
  c += S(k.slabOf(die, 11, 2.6, P, 3, 0.4), { tone: "hi", lit: true, crease: "lo" });
  const H = [];
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++)
      if (x < 3 || x > 4 || (y > 2 && y < 5)) {
        const q = 1.7,
          X = -7 + x * q,
          Y = -7 + y * q;
        H.push(
          k.onTop(
            [
              [X, Y],
              [X + 1.3, Y],
              [X + 1.3, Y + 1.3],
              [X, Y + 1.3],
            ],
            13.6,
            P,
            true,
          ),
        );
      }
  c +=
    `<path d="${H.join("")}" class="e-ink"/>` +
    D(
      k.corners(chip, 4).map(([x, y]) => at([x, y, 11])),
      { size: 0.6, tone: "mid" },
    );
  const caps = [
    [-52, 20],
    [-52, 6],
    [20, -52],
    [6, -52],
    [52, 24],
    [24, 53],
  ].map(([x, y]) =>
    put(
      x,
      y,
      S(k.cylinder(x, y, 5, 5, 10, P, 26, 0.4), { tone: "mid" }) +
        L(k.sideArc(x, y, 5, 12.6, P, 12), { tone: "lo" }) +
        L(k.lineOnTop([x - 2.6, y], [x + 2.6, y], 15, P), { tone: "lo" }),
    ),
  );
  const small = [
    [-54, -34, 14, 18],
    [-34, -56, 18, 14],
    [44, -34, 14, 20],
    [-34, 44, 20, 14],
    [44, 38, 9, 7],
    [38, 58, 9, 6],
  ]
    .slice(0, 4)
    .map(([x, y, w, d]) =>
      put(
        x + w / 2,
        y + d / 2,
        S(k.slabOf({ x, y, w, d, r: 1 }, 5, 4, P, 3, 0.4), { tone: "mid" }) +
          L(k.planOutline(k.insetPlan({ x, y, w, d, r: 1 }, 2.4), 9, P, 2), { tone: "lo" }) +
          D([at([x + 4, y + 4, 9])], { size: 0.6, tone: "mid" }),
      ),
    );
  o.push(withPosts(HS[3], 5, [put(0, 0, c), ...caps, ...small]));
  return o.join("");
}

/* 5 interface: a glass screen in a frame */
function face() {
  const o = [
    S(k.slabOf(B, 0, 6, P, 9, 0), { tone: "mid" }),
    L(k.sideSeam(B, 2.4, P, 9), { tone: "lo" }),
    S(k.slabOf(k.insetPlan(B, 1.4), 6, 3.4, P, 9, 0.9), { tone: "hi", crease: "lo" }),
  ];
  const z = 9.4,
    box = (x, y, w, d, r = 2) => k.planOutline({ x, y, w, d, r }, z, P, 4),
    fillB = (x, y, w, d, r, cls) => `<path class="${cls}" d="${box(x, y, w, d, r)}"/>`;
  o.push(fillB(-60, -60, 120, 120, 4, "e-glass"), L(box(-60, -60, 120, 120, 4), { tone: "lo" }));
  // read with x to the right and y down: a sidebar, a list and one button
  o.push(
    L(k.lineOnTop([-28, -60], [-28, 60], z, P) + k.lineOnTop([-28, -42], [60, -42], z, P), {
      tone: "faint",
    }),
  );
  const bar = (x, y, w, t) => fillB(x, y, w, 3.2, 1.4, t);
  o.push(fillB(-54, -54, 6, 6, 1.4, "e-lit"), bar(-45, -52.6, 12, "e-a"));
  [-36, -26, -16, 0, 10].forEach((y, i) =>
    o.push(
      i === 1 ? fillB(-56, y - 3, 25, 9.2, 2, "e-c") : "",
      fillB(-53, y, 3.2, 3.2, 1, "e-b"),
      bar(-47, y, [10, 13, 9, 12, 8][i], i === 1 ? "e-a" : "e-b"),
    ),
  );
  o.push(bar(-20, -52.6, 24, "e-a"));
  [-32, -20, -8, 4, 16].forEach((y, i) =>
    o.push(
      i === 1 ? fillB(-24, y - 3.4, 80, 10, 2, "e-c") : "",
      `<path class="${i < 2 ? "e-lit" : "e-b"}" d="${k.ring(-18, y + 1.6, 2, z, P, 16)}"/>`,
      bar(-12, y, [30, 38, 24, 34, 28][i], i < 3 ? "e-a" : "e-b"),
      bar(44, y, 9, "e-b"),
    ),
  );
  o.push(
    fillB(28, 38, 26, 12, 5, "e-lit"),
    bar(35, 42.4, 12, "e-dark"),
    `<path class="iso-line" data-tone="lit" data-e="tap" d=""/>`,
  );
  o.push(
    D(
      k.corners(B, 5.4).map(([x, y]) => at([x, y, 9.4])),
      { size: 0.7, tone: "mid" },
    ),
  );
  return o.join("");
}

const mods = [database(), queue(), cache(), logic(), face()];
const names = [
  ["Database", "It keeps every order safe."],
  ["Queue", "It carries slow work in the background."],
  ["Cache", "It remembers recent answers."],
  ["Logic", "It decides what happens next."],
  ["Interface", "It answers your tap at once."],
];
const right = k.corners(B, 0).sort((a, b) => at([...b, 0])[0] - at([...a, 0])[0])[0],
  hMid = [4.5, 3, 3, 2.5, 4.7];
let body = "";
mods.forEach((m, i) => {
  body += `<g data-m="${i}">${m}</g>`;
  if (i < 4)
    body +=
      `<g data-rods="${i}">` +
      posts.map(() => `<path class="iso-line" data-tone="mid" d=""/>`).join("") +
      `</g>`;
});
body +=
  `<g data-e="labels">` +
  names
    .map(([a, b], i) => {
      const p = at([right[0], right[1], hMid[i]]);
      return `<g data-l="${i}"><path class="iso-line" data-tone="mid" d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}H${(p[0] + 26).toFixed(1)}"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2" class="e-dot"/><text x="${(p[0] + 34).toFixed(1)}" y="${(p[1] + 4.5).toFixed(1)}" class="e-name">${a}</text><text x="${(p[0] + 34).toFixed(1)}" y="${(p[1] + 23).toFixed(1)}" class="e-say">${b}</text></g>`;
    })
    .join("") +
  `</g>`;
body += `<circle data-e="pulse" r="4" class="e-pulse"/>`;
const css =
  readFileSync("src/components/iso/iso.css", "utf8")
    .split("@keyframes")[0]
    .replace(/\.dark \.iso \{[^}]*\}/, "") +
  `
.iso{--anatomy-paper:#08090A;--anatomy-face:#1E1F20;--anatomy-top:#26282A;--anatomy-shade-0:#101112;--anatomy-shade-1:#141516;--anatomy-shade-2:#191A1B;--anatomy-shade-3:#1E1F20;--anatomy-lit-top:#67232C;--anatomy-lit-shade:#39232E;--anatomy-hi:#D9DBDD;--anatomy-mid:#8A8F98;--anatomy-lo:#595C62;--anatomy-faint:#2C2F30;--anatomy-lit:#FF2357;--anatomy-halo:#000;--anatomy-halo-opacity:.9;--anatomy-dot:#e6e6e6;--anatomy-weight:.8px}
.e-ink,.e-lit{fill:#FF2357}.e-glass{fill:#0A0B0C}.e-a{fill:#C9CCD1}.e-b{fill:#595C62}.e-c{fill:#1E2122}.e-dark{fill:#33101A}.e-dot{fill:#F7F8F8}.e-pulse{fill:#FF667F}
.e-name{fill:#F7F8F8;font:590 15px/20px "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.01em}.e-say{fill:#8A8F98;font:400 13px/18px "Inter Variable",Inter,system-ui,sans-serif}
.iso[data-theme="light"]{--anatomy-paper:#F2F1ED;--anatomy-face:#FFFFFF;--anatomy-top:#FCFCFA;--anatomy-shade-0:#CFCDC5;--anatomy-shade-1:#DBD9D2;--anatomy-shade-2:#E6E5DF;--anatomy-shade-3:#EFEEEA;--anatomy-lit-top:#FFC4CE;--anatomy-lit-shade:#FFA3B3;--anatomy-hi:#26251E;--anatomy-mid:#6B675D;--anatomy-lo:#8F8C84;--anatomy-faint:#CFCDC6;--anatomy-lit:#F40B4D;--anatomy-halo:#26251E;--anatomy-halo-opacity:.3;--anatomy-dot:#26251E}
[data-theme="light"] :is(.e-ink,.e-lit,.e-pulse){fill:#F40B4D}[data-theme="light"] :is(.e-glass,.e-dark){fill:#FFFFFF}[data-theme="light"] .e-a{fill:#45443D}[data-theme="light"] .e-b{fill:#B8B5AD}[data-theme="light"] .e-c{fill:#EFEEEA}[data-theme="light"] .e-dot{fill:#26251E}`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" class="iso iso-svg" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="A software engine that comes apart into five parts: interface, logic, cache, queue and database."><style>${css}</style>${body}</svg>`;

// the few numbers the page needs to move it
const up = at([0, 0, 0])[1] - at([0, 0, 1])[1],
  mv = (x) => {
    const a = at([0, 0, 0]),
      b = at([x, 0, 0]);
    return [b[0] - a[0], b[1] - a[1]];
  };
const arms = [];
for (let i = 0; i <= 12; i++) arms.push(S(armD(-0.12 + i * 0.02), { tone: "hi", crease: "lo" }));
const marks = [];
for (let i = 0; i < 48; i++) {
  const a = (i / 48) * Math.PI * 2;
  marks.push(
    k.lineOnTop(
      [-6 + Math.cos(a) * 17, -4 + Math.sin(a) * 17],
      [-6 + Math.cos(a) * 43, -4 + Math.sin(a) * 43],
      27.8,
      P,
    ),
  );
}
const taps = [];
for (let i = 0; i < 14; i++) taps.push(k.ring(41, 44, 3 + i * 1.5, 9.5, P, 36));
const data = {
  up,
  mid,
  spread: SPREAD,
  z: Z,
  hs: HS,
  posts: posts.map((p) => at([...p, 0])),
  slot: mv(24),
  right: at([right[0], right[1], 0]),
  hMid,
  arms,
  marks,
  taps,
  vw: VW,
  vh: VH,
};
// Its own class names keep the drawing apart from iso.css, which other pages load.
const scope = (markup) => markup.replaceAll(/(?<=class="|[ .])iso(?=[ "{:[-])/g, "engine");
data.arms = arms.map(scope);
writeFileSync("public/home/software-engine.json", JSON.stringify({ svg: scope(svg), data }));
