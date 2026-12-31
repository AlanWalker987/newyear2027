// Paint the still scenery once per viewport. Only the few lights above it animate.
export function landscape(canvas: HTMLCanvasElement) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const ratio = Math.min(2, devicePixelRatio, 2500 / Math.max(w, h));
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const c = canvas.getContext("2d")!;
  c.scale(ratio, ratio);
  let seed = 2027;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const horizon = h * 0.845;
  const sky = c.createLinearGradient(0, 0, 0, horizon);
  ["#0c0a1c", "#131029", "#211632", "#35203f", "#974e66", "#ffd1a0"].forEach((color, i) =>
    sky.addColorStop([0, 0.24, 0.55, 0.78, 0.94, 1][i], color),
  );
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  function light(x: number, y: number, rx: number, ry: number, color: string) {
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + "00");
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  light(w / 2, horizon, w * 0.45, h * 0.22, "#ffae795e");
  light(w / 2, h * 0.31, w * 0.4, h * 0.35, "#91495c32");

  // Translucent, wind-swept clouds from layered value noise.
  const cloud = document.createElement("canvas");
  cloud.width = Math.ceil(w * 0.65);
  cloud.height = Math.ceil(horizon * 0.65);
  const b = cloud.getContext("2d")!;
  const pixels = b.createImageData(cloud.width, cloud.height);
  const values = Float32Array.from({ length: 65536 }, rand);
  const blend = (a: number, d: number, u: number) => a + (d - a) * u * u * (3 - 2 * u);
  function noise(x: number, y: number) {
    const i = Math.floor(x),
      j = Math.floor(y);
    const n = (i + 256 * j) & 65535;
    return blend(
      blend(values[n], values[(n + 1) & 65535], x - i),
      blend(values[(n + 256) & 65535], values[(n + 257) & 65535], x - i),
      y - j,
    );
  }
  for (let y = 0; y < cloud.height; y++) {
    const v = y / cloud.height;
    for (let x = 0; x < cloud.width; x++) {
      const u = x / cloud.width,
        edge = Math.abs(2 * u - 1);
      let a = x / 130,
        d = y / 93 + u * 2 + 7 + 28 * Math.pow(v, 6);
      let n = 0;
      for (let s = 1; s < 64; s *= 2) {
        n += (noise(a, d) - 0.46) / Math.pow(s, 0.73);
        a *= 2.13;
        d *= 2.06;
      }
      const k = (y * cloud.width + x) * 4;
      pixels.data[k] = 156 + v * 84;
      pixels.data[k + 1] = 106 + v * 20;
      pixels.data[k + 2] = 210 - v * 45;
      pixels.data[k + 3] = (n + 0.15) * (9 + 47 * edge * edge + 30 * v ** 5) + rand() * 6;
    }
  }
  b.putImageData(pixels, 0, 0);
  c.drawImage(cloud, 0, 0, w, horizon);
  for (let i = 0; i < (w * h) / 775; i++) {
    const x = rand() * w,
      y = rand() * horizon,
      r = rand() ** 5 * 1.05 + 0.22;
    c.globalAlpha =
      (0.23 + 0.72 * rand()) * (Math.abs(x / w - 0.5) < 0.38 && y > h * 0.29 ? 0.24 : 1);
    if (r > 1) light(x, y, 6, 6, "#ffcb855a");
    c.fillStyle = rand() > 0.4 ? "#ffdfaf" : "#f7e7ff";
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;

  function pine(x: number, y: number, size: number) {
    c.beginPath();
    c.moveTo(x, y - size);
    for (const dir of [1, -1]) {
      for (let j = 1; j <= 32; j++) {
        const t = dir === 1 ? j / 32 : (33 - j) / 32;
        const r = (rand() * 0.09 + 0.08) * size * t * dir;
        c.lineTo(x + r, y - size * (1 - t));
        c.lineTo(x + r * 0.41, y - size * (1 - t + 0.03));
      }
    }
    c.fill();
    c.fillRect(x - size * 0.006, y - size * 0.89, size * 0.012, size * 0.9);
  }
  // Successive slopes fall away toward a path of reflected light.
  const ranges = [
    [15, 11, 13, 9, 7, 9, 5, 6, 3, 5, 4, 2, 3, 6, 5, 8, 11, 9, 13, 15, 18],
    [11, 12, 8, 7, 9, 6, 5, 3, 4, 2, 1, 1, 2, 3, 3, 4, 6, 8, 7, 10, 12],
    [10, 8, 7, 6, 4, 3, 3, 2, 1, 1, 0, 0, 1, 1, 2, 4, 5, 6, 6, 8, 9],
    [6, 5, 4, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 3, 5, 6],
  ];
  ranges.forEach((ridge, i) => {
    const color = ["#704059", "#472942", "#2a1a34", "#181224"][i];
    const bottom = horizon + (i - 2) * h * 0.006;
    c.fillStyle = color;
    const heights: number[] = [];
    for (let x = 0; x <= w; x++) {
      const pos = (x / w) * 19.999,
        j = Math.floor(pos);
      const rough =
        (noise(x / 26, i) - 0.5) * 1.75 + (noise(x / 6, i + 10) - 0.5) * 0.76 + rand() * 0.36;
      const altitude = ridge[j] + (ridge[j + 1] - ridge[j]) * (pos - j);
      heights.push(bottom - Math.max(0, altitude + rough) * h * 0.01);
    }
    c.beginPath();
    c.moveTo(0, bottom);
    heights.forEach((y, x) => c.lineTo(x, y));
    c.lineTo(w, bottom);
    c.fill();
    if (i >= 2)
      heights.forEach((y, x) => {
        if (y < bottom - 3 && Math.abs(x / w - 0.5) > 0.09 && rand() > 0.42)
          pine(x, y + 2, (0.005 + 0.014 * rand()) * h * (i - 1));
      });
  });
  const water = c.createLinearGradient(0, horizon, 0, h);
  water.addColorStop(0, "#744057");
  water.addColorStop(0.32, "#382039");
  water.addColorStop(1, "#100d19");
  c.fillStyle = water;
  c.fillRect(0, horizon, w, h - horizon);
  light(w * 0.5, horizon, w * 0.31, h * 0.13, "#f1876388");
  light(w * 0.5, horizon, w * 0.068, h * 0.16, "#ffbc8588");
  for (let i = 0; i < w * 3; i++) {
    const y = rand() ** 1.6;
    c.fillStyle = rand() < 0.55 ? "#ffad8b24" : "#120b2380";
    c.fillRect(rand() * w, horizon + (h - horizon) * y, rand() * (5 + 32 * y), 0.4 + rand() * 0.9);
  }
  for (let i = 0; i < 340; i++) {
    const z = rand() ** 2;
    c.globalAlpha = rand() * (1 - z);
    c.fillStyle = "#ffdfa0";
    c.fillRect(
      w * (0.5 + (rand() - rand()) * (0.028 + z * 0.11)),
      horizon + (h - horizon) * z,
      rand() * (3 + 14 * z),
      0.4 + rand(),
    );
  }
  c.globalAlpha = 1;
  for (const side of [0, 1]) {
    c.save();
    if (side) {
      c.translate(w, 0);
      c.scale(-1, 1);
    }
    for (let i = 0; i < 42; i++) {
      const x = (0.09 + rand() * 0.31) * w;
      const y = horizon - 2 - rand() ** 2 * (0.43 - x / w) * h * 0.056;
      light(x, y, 5, 3, "#ff902b80");
      c.fillStyle = "#ffe1a3";
      c.fillRect(x, y, rand() * 1.7 + 0.45, 1);
      c.fillStyle = "#ffb06448";
      c.fillRect(x, horizon + rand() * 4, 1, rand() * 6);
    }
    for (let i = 0; i < 2; i++) {
      const extent = w * (i === 0 ? 0.32 : 0.2);
      c.fillStyle = i === 0 ? "#120e20" : "#090812";
      for (let x = 0; x < extent; x++) {
        const a = 1 - x / extent;
        const y =
          horizon +
          h * (i === 0 ? 0.019 : 0.095) -
          h * a ** 1.5 * (0.09 + 0.03 * i) -
          noise(x / 20, side) * 4 +
          (i === 1 ? h * 0.075 * (1 - a) ** 4 : 0);
        c.fillRect(x, y, 1.3, (i === 0 ? horizon + h * (0.019 + 0.065 * a * a) : h + 0.01 * h) - y);
        if (i === 0 && rand() < 0.53)
          pine(x, y + 2, h * (0.01 + a ** 1.8 * (0.04 + rand() * 0.065)));
        if (i === 1 && rand() < 0.15) pine(x, y + 5, h * a * (0.045 + rand() * 0.17));
      }
      if (i === 1) pine(w * 0.038, h * 0.93, h * (side ? 0.31 : 0.25));
    }
    c.restore();
  }
}
