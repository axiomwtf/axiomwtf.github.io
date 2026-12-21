const { round: R, abs: A, sin, cos, min, max, floor } = Math;
let W,
  H = 400,
  c,
  seed,
  night = false;
const rand = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const choose = (a) => a[floor(rand() * a.length)];
const col = (a, b) => (night ? b : a);
function layer(el, w = W, h = H) {
  el.width = w;
  el.height = h;
  c = el.getContext("2d");
  c.imageSmoothingEnabled = false;
}
function box(x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(R(x), R(y), R(w), R(h));
}
function line(x, y, u, v, color, t = 1) {
  let n = max(1, Math.ceil(max(A(u - x), A(v - y))));
  for (let i = 0; i <= n; i++)
    box(x + ((u - x) * i) / n, y + ((v - y) * i) / n, t, t, color);
}
function grad(y1, y2, colors) {
  let g = c.createLinearGradient(0, y1, 0, y2);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function oval(x, y, w, h, color) {
  for (let i = -h; i <= h; i++) {
    let r = R(w * Math.sqrt(1 - (i / (h + 0.3)) ** 2));
    box(x - r, y + i, 2 * r + 1, 1, color);
  }
}
function glow(x, y, r, color) {
  let g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + "00");
  box(x - r, y - r, r * 2, r * 2, g);
}
function noise(n) {
  let a = Array.from({ length: n + 2 }, () => rand() * 2 - 1);
  return (x) => {
    let i = floor(x);
    return a[i] + (a[i + 1] - a[i]) * (x - i);
  };
}
function ridge(points, amp) {
  let ns = [3, 7, 15, 31, 62, 125, 250].map((n) => [n, noise(n)]);
  return Array.from({ length: W }, (_, x) => {
    const u = (x / W) * (points.length - 1),
      j = floor(u);
    return R(
      points[j] +
        (points[j + 1] - points[j]) * (u - j) +
        ns.reduce((s, [n, f], i) => s + f((x / W) * n) * amp * 0.64 ** i, 0),
    );
  });
}
function cloud(x, y, w, h) {
  const low = col("#e496b4", "#342f71"),
    mid = col("#ffb39f", "#4e498e"),
    hi = col("#ffe1ab", "#8275ba");
  let lumps = Array.from({ length: 16 }, () => [rand(), rand() * 0.24 + 0.05]);
  const f = noise(42);
  for (let j = 0; j < w; j++) {
    let u = j / w,
      b = sin(u * Math.PI),
      depth = 0;
    for (let [p, r] of lumps)
      depth = max(depth, Math.sqrt(max(0, r * r - (p - u) ** 2)));
    let v = R((depth * 3 + 0.08 * f(u * 42)) * h * b);
    if (v < 1) continue;
    box(x + j, y - v, 1, v, hi);
    box(x + j, y - v + 1, 1, max(0, v - 2), mid);
    if (v > 6)
      box(x + j, y - v + R(3 + 2 * sin(u * 25)), 1, max(0, v - 5), low);
  }
  for (let i = 0; i < w / 7; i++)
    box(
      x + rand() * w,
      y + rand() * 5 - 3,
      rand() * w * 0.29,
      choose([1, 1, 2]),
      choose([mid, hi, mid]),
    );
}
function pine(x, y, h, color, lit) {
  h = R(h);
  let w = max(1, R(h * 0.025));
  box(x, y - h, 1, h, color);
  box(x - floor(w / 2), y - h * 0.62, w, h * 0.62, color);
  for (let i = 2; i < h * 0.9; i += max(1, R(h * 0.023))) {
    let width = (1 + i * 0.217) * (0.75 + rand() * 0.6);
    for (let d of [-1, 1]) {
      let len = R(width * (0.6 + rand() * 0.55));
      for (let k = 0; k < len; k++) {
        let a = y - h + i + k * 0.56 + (rand() - 0.5) * len * 0.24;
        let l = 1 + (len - k) * (0.24 + rand() * 0.42);
        box(x + d * k, a, 1, l, color);
        if (lit && d == 1 && rand() < 0.44) box(x + d * k, a, 1, 1, lit);
      }
    }
  }
}
function tower(x, y, scale) {
  c.save();
  c.translate(R(x), R(y));
  c.scale(scale, scale);
  const ink = "#181332",
    wood = "#432245",
    side = "#72334e",
    light = col("#fc805a", "#af4961"),
    gold = "#ffcb71";
  // Splayed legs, landings and braces
  for (let d of [-1, 1]) {
    line(d * 12, -53, d * 18, 2, ink, 3);
    line(d * 9, -53, d * 13, 0, wood, 2);
    line(d * 12, -52, -d * 14, -29, ink, 2);
    line(d * 14, -28, -d * 17, -3, ink, 2);
    line(d * 14, -27, -d * 15, -27, ink, 2);
  }
  line(12, -50, -12, -29, side);
  line(-12, -26, 13, -5, side);
  for (let i = 0; i < 11; i++) {
    box(11 - 2 * i, -49 + i * 2, 6, 1, wood);
    box(-10 + i * 2, -25 + i * 2, 6, 1, wood);
  }
  box(-17, -29, 36, 2, ink);
  box(-19, -29, 29, 1, side);
  // Radio mast and windsock
  box(10, -111, 1, 41, ink);
  box(9, -95, 3, 20, wood);
  line(10, -99, -1, -78, wood);
  line(10, -99, 18, -78, wood);
  box(5, -100, 11, 1, ink);
  box(8, -106, 5, 1, ink);
  box(10, -112, 1, 2, "#fff4c9");
  glow(10, -111, 5, "#ff6054bb");
  box(-12, -94, 1, 19, ink);
  box(-13, -95, 3, 2, ink);
  for (let i = 0; i < 15; i++)
    box(
      -13 - i,
      -92 + sin(i * 0.4) * 1.3,
      1,
      6 - i * 0.27,
      i % 6 < 3 ? "#ff5d46" : "#ffe9b4",
    );
  // Cabin and windows
  box(-18, -76, 37, 22, ink);
  box(-17, -74, 25, 17, side);
  for (let i = 0; i < 5; i++) {
    let a = -16 + 7 * i;
    box(a, -72, 6, 10, i < 3 ? "#ff9954" : "#ab4b54");
    box(a, -71, 6, 7, i < 3 ? "#ffe795" : gold);
    box(a, -71, 2, 7, i < 3 ? "#fff3b8" : "#ff9652");
    box(a, -69, 6, 1, side);
    box(a + 3, -72, 1, 10, wood);
  }
  box(-19, -62, 38, 1, ink);
  for (let i = 0; i < 3; i++) box(-18, -61 + 2 * i, 25, 1, light);
  box(5, -73, 2, 18, ink);
  box(-19, -76, 2, 20, ink);
  for (let i = 0; i <= 9; i++) {
    box(-6 - 2 * i, -85 + i, 12 + i * 4, 1, ink);
    box(-5 - 2 * i, -85 + i, 5 + i * 1.4, 1, i % 3 == 0 ? side : wood);
    box(-6 - 2 * i, -85 + i, 2, 1, light);
  }
  box(-24, -76, 48, 2, ink);
  box(-24, -76, 24, 1, side);
  box(-24, -55, 49, 4, ink);
  box(-24, -55, 34, 1, light);
  for (let i = -24; i <= 24; i += 4) box(i, -61, 1, 6, ink);
  box(-25, -61, 51, 1, ink);
  box(-24, -58, 49, 1, ink);
  glow(-7, -67, 21, "#ff9e3e55");
  c.restore();
}
export function landscape(hero, scene, isNight) {
  night = isNight;
  seed = 97313;
  W = R((H * hero.clientWidth) / hero.clientHeight);
  const mobile = W < 370,
    sun = R(W * (mobile ? 0.35 : 0.418)),
    water = 289,
    sy = mobile ? 232 : 234;
  layer(scene.querySelector(".sky"));
  box(
    0,
    0,
    W,
    H,
    grad(
      0,
      270,
      night
        ? ["#100f38", "#23225c", "#41418a", "#7062b0", "#9c81c8"]
        : ["#5c61b3", "#9581ce", "#ec9eb7", "#ffb088", "#ffdf91"],
    ),
  );
  glow(sun, sy, 182, col("#ffdf7ec9", "#668bff88"));
  for (let i = 0; i < W * 0.38; i++) {
    let x = R(rand() * W),
      y = R(rand() * 194),
      a = rand();
    c.globalAlpha = (night ? 1 : 0.68) * a;
    if (i % 16 === 0) {
      box(x - 2, y, 5, 1, "#fff");
      box(x, y - 2, 1, 5, "#fff");
    } else box(x, y, 1, 1, "#fff");
    c.globalAlpha = 1;
  }
  const radius = mobile ? 20 : 28;
  glow(sun, sy, radius * 2.8, col("#fff778cc", "#bcbfff77"));
  oval(sun, sy, radius, radius, col("#fffac0", "#e9faff"));
  if (night) {
    oval(sun - 8, sy - 5, 5, 3, "#c9dcff");
    oval(sun - 4, sy + 5, 3, 2, "#c9dcff");
  }
  for (let [x, y, w, h] of [
    [-0.08, 103, 0.31, 36],
    [0.77, 80, 0.29, 29],
    [0.08, 135, 0.19, 13],
    [0.73, 154, 0.34, 42],
    [-0.1, 189, 0.42, 46],
    [0.53, 206, 0.31, 11],
    [0.15, 217, 0.22, 8],
    [0.71, 179, 0.22, 15],
  ])
    cloud(R(x * W), y, R(w * W), R(mobile ? h * 0.64 : h));
  for (let i = 0; i < 38; i++)
    box(
      rand() * W,
      182 + rand() * 64,
      rand() * W * 0.11,
      1,
      col("#ffe4b28c", "#9d8ed885"),
    );
  // distant peaks
  let cols = night
    ? ["#7361a4", "#52498c", "#383875", "#28275a", "#191c42"]
    : ["#ed8f91", "#c5728c", "#875487", "#533970", "#31295c"];
  let contours = [
    [193, 210, 227, 216, 242, 254, 228, 236, 214, 204, 219, 215],
    [216, 188, 223, 243, 263, 251, 260, 230, 218, 230, 201, 218],
    [205, 227, 248, 242, 265, 276, 261, 245, 251, 225, 215],
    [241, 235, 262, 272, 279, 284, 274, 267, 244, 236, 242],
    [249, 266, 277, 285, 294, 297, 288, 280, 264, 257, 248],
  ];
  contours.forEach((arr, i) => {
    const ys = ridge(arr, i < 3 ? 9 : 4),
      color = cols[i];
    for (let x = 0; x < W; x++) {
      let y = ys[x];
      box(x, y, 1, H - y, color);
      if (i < 3) {
        let d = x < sun ? 1 : -1,
          shade = ys[x + d * 6] - y;
        if (shade > 0)
          box(
            x,
            y,
            1,
            shade * (1.5 + rand() * 0.6),
            night ? "#b3a2f12b" : "#ffbb8e52",
          );
      } else pine(x, y + 1, 2 + rand() * (i * 2), color);
    }
  });
  // Water, broken reflections
  let ctx = c;
  const copy = document.createElement("canvas");
  layer(copy);
  c.drawImage(ctx.canvas, 0, 0);
  c = ctx;
  box(
    0,
    water,
    W,
    H - water,
    grad(
      water,
      390,
      night
        ? ["#8886cc", "#483d8e", "#171741"]
        : ["#ffab86", "#ce6988", "#623f77"],
    ),
  );
  for (let y = water; y < H; y++) {
    let dy = y - water;
    c.globalAlpha = 0.59;
    c.drawImage(
      copy,
      R((rand() - 0.5) * (6 + dy * 0.45)),
      water - 1 - dy,
      W,
      1,
      0,
      y,
      W,
      1,
    );
    c.globalAlpha = 1;
    for (let i = 0; i < 9; i++)
      box(
        rand() * W,
        y,
        rand() * 16,
        1,
        choose(["#fff4cc38", "#35164524", "#fff4cc26"]),
      );
    let spread = 5 + dy * 0.36;
    for (let i = 0; i < 3; i++)
      if (rand() < 0.81)
        box(
          sun + rand() * spread * 2 - spread - 4,
          y,
          2 + rand() * (9 + dy * 0.1),
          1,
          col(choose(["#ffcb80", "#fff8ae", "#fff6cb"]), "#dbeaff"),
        );
  }
  for (const [x, y, k] of [
    [0.24, 166, 1],
    [0.28, 176, 0.7],
    [0.32, 161, 0.53],
    [0.66, 201, 0.63],
    [0.69, 195, 0.45],
  ]) {
    let u = R(x * W);
    for (let d of [-1, 1]) {
      line(u, y, u + d * 3 * k, y - 3 * k, "#462954");
      line(u + d * 3 * k, y - 3 * k, u + d * 6 * k, y - 3 * k, "#462954");
    }
  }
  layer(scene.querySelector(".middle"));
  let hill = ridge([261, 283, 307, 326, 359, 371, 354, 320, 300, 280, 274], 4);
  const mid = col("#28204c", "#141537");
  for (let x = 0; x < W; x++) {
    box(x, hill[x], 1, H - hill[x], mid);
    if (rand() < 0.28) pine(x, hill[x] + 4, 7 + rand() * 24, mid);
  }
  layer(scene.querySelector(".near"));
  const ink = "#110f29",
    edge = col("#4e2850", "#28214a"),
    tx = R(W * (mobile ? 0.793 : 0.803)),
    ty = 278;
  let land = ridge([310, 325, 339, 364, 383, 389, 365, 310, 281, 279, 287], 5);
  for (let x = 0; x < W; x++) {
    let y = R(min(land[x], ty + max(0, A(x - tx) - 22) * 1.3));
    land[x] = y;
    box(x, y, 1, H - y, ink);
    if (x > W * 0.61) {
      box(x, y, 1, rand() * 7, edge);
      if (rand() < 0.38)
        box(x, y, 1, rand() * 2 + 1, col("#cb5953", "#51408b"));
      if (rand() < 0.32)
        box(x, y + 8 + rand() * 20, rand() * 6, rand() * 11, edge);
    }
  }
  let scale = W > 485 ? 1 : 0.75;
  tower(tx, ty, scale);
  for (let i = 0; i < 3; i++) {
    let a = tx + R(21 * scale),
      b = ty - R(58 * scale) + i * 3;
    for (let x = a; x < W; x++) {
      let p = (x - a) / (W - a);
      box(x, b + sin(p * Math.PI) * (10 + i * 3) - p * 9, 1, 1, ink);
    }
  }
  for (let i = 0; i < 36; i++) {
    let x = R(rand() * W * 0.26),
      y = land[x] + 4;
    pine(x, y, 15 + rand() * max(10, 84 - (x / W) * 290), ink, edge);
  }
  for (let [u, h] of [
    [0.012, 143],
    [0.065, 116],
    [0.116, 90],
    [0.177, 65],
    [0.97, 118],
    [0.91, 72],
    [0.999, 145],
    [0.69, 39],
    [0.718, 30],
  ]) {
    let x = min(W - 1, R(u * W));
    if (A(x - tx) > 26 * scale)
      pine(x, land[x] + 7, h * (mobile ? 0.68 : 1), ink, edge);
  }
  for (let i = 0; i < W; i++) {
    let x = floor(rand() * W),
      y = land[x],
      d = rand() * 6;
    line(x, y + 3, x + (rand() - 0.5) * 7, y - d, ink);
  }
  box(0, 316, W, 84, grad(316, 376, ["#110f2900", ink]));
}

export function treeline(el) {
  const width = R((el.clientWidth / el.clientHeight) * 230);
  layer(el, width, 230);
  seed = 440;
  for (let i = 0; i < width * 0.38; i++) {
    let x = R(rand() * width),
      y = R(rand() * 180);
    if (A(x - width / 2) < 110 && y > 35) continue;
    box(x, y, 1, 1, choose(["#ffffd455", "#ffd6b7aa", "#cbb8ff55"]));
    if (i % 12 === 0) {
      box(x - 1, y, 3, 1, "#ffdbb188");
      box(x, y - 1, 1, 3, "#ffdbb188");
    }
  }
  for (let n = 0; n < 3; n++) {
    let color = ["#362859", "#201a42", "#110f29"][n];
    for (let x = 0; x < width; x++) {
      let edge = (A(x - width / 2) / (width / 2)) ** 4;
      let hill =
        201 + 12 * n + sin(x * 0.058 + n) * 3 - edge * (width < 330 ? 18 : 36);
      box(x, hill, 1, 231 - hill, color);
      if (rand() < 0.23)
        pine(
          x,
          hill + 2,
          6 + rand() * 12 + edge * rand() * (width < 330 ? 25 : 75),
          color,
        );
    }
  }
  let x = R(width / 2);
  c.translate(x, 221);
  box(-17, -15, 35, 15, "#110f29");
  box(-14, -28, 4, 11, "#110f29");
  for (let i = 0; i < 14; i++)
    box(-i * 1.5 - 1, -29 + i, 2 + i * 3, 1, "#110f29");
  for (let j of [-13, 7]) {
    box(j, -12, 6, 6, "#ffbe76");
    box(j + 2, -12, 1, 6, "#8e5054");
    box(j, -10, 6, 1, "#8e5054");
    glow(j + 3, -9, 12, "#ff9a5044");
  }
  box(-3, -11, 6, 10, "#4a2748");
  box(-2, -10, 4, 4, "#ffd190");
  for (let i = 0; i < 8; i++)
    box(-12 + sin(i * 0.8) * 3, -31 - i * 2, 1 + rand() * 4, 2, "#ffcec340");
}
