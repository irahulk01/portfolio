type Context = CanvasRenderingContext2D;
function dot(c: Context, x: number, y: number, r: number, color: string) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
}
export function home(c: Context, t: number) {
  c.save();
  c.fillStyle = "#14151dfc";
  c.fillRect(305, 137, 226, 137);
  c.font = "6.2px monospace";
  const lines = [
    "const saveScore = async (player, score) => {",
    "  const game = await session(player);",
    "  const update = { score, updatedAt: Date.now() };",
    "  await game.update(update);",
    "  return { status: 'saved' };",
    "};",
    "",
    "await saveScore(player, score);",
    "",
    "// Sync the Android leaderboard",
    "const leaders = await game.topScores(10);",
    "return response.json(leaders);",
  ];
  let length = 110 + ((t * 29) % 302);
  lines.forEach((s, i) => {
    c.fillStyle =
      i === 9 ? "#749388" : ["#acb9ea", "#b89ace", "#87c9be", "#e9bb91"][i % 4];
    c.fillText(s.slice(0, Math.floor(length)), 309, 145 + i * 10.7);
    length = Math.max(0, length - s.length);
  });
  c.globalCompositeOperation = "screen";
  for (let i = 0; i < 54; i++) {
    const x = (i * 117.1 + Math.sin(i + t * 0.4) * 8) % 768;
    dot(
      c,
      x,
      320 - ((i * 41 + t * 4) % 310),
      0.35 + (i % 4) * 0.19,
      "#ffda9555",
    );
  }
  c.filter = "blur(4px)";
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    for (let j = 0; j < 85; j++)
      c.lineTo(
        638 + i * 7 + Math.sin(j * 0.097 + t * 1.45 + i) * (2 + j * 0.095),
        276 - j,
      );
    c.lineWidth = 3;
    c.strokeStyle = "#ffe9d525";
    c.stroke();
  }
  c.restore();
}
export const pins = [
  [286, 156],
  [426, 214],
  [529, 250],
];
const route = [
  [286, 156],
  [305, 163],
  [323, 181],
  [346, 185],
  [366, 197],
  [390, 217],
  [408, 215],
  [426, 214],
  [448, 229],
  [475, 236],
  [508, 254],
  [529, 250],
];
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});
export function map(c: Context, t: number) {
  c.fillStyle = "#e7eff3";
  c.font = "bold 10px sans-serif";
  c.fillText("StorTrack", 159, 110);
  c.font = "8px monospace";
  c.fillText(clock.format(new Date()) + " IST", 548, 73);
  const progress = ((t * 0.105) % 1) * (route.length - 1);
  const i = Math.floor(progress),
    a = route[i],
    b = route[i + 1];
  const x = a[0] + (b[0] - a[0]) * (progress - i),
    y = a[1] + (b[1] - a[1]) * (progress - i);
  c.beginPath();
  route.slice(0, i + 1).forEach(([px, py]) => c.lineTo(px, py));
  c.lineTo(x, y);
  c.strokeStyle = "#ffb266";
  c.lineWidth = 1.5;
  c.stroke();
  for (const [px, py] of pins) {
    const u = (t % 2) / 2;
    c.beginPath();
    c.arc(px, py, 5 + u * 11, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,171,94," + (1 - u) + ")";
    c.stroke();
  }
  dot(c, x, y, 4.5, "#ff9f4777");
  dot(c, x, y, 2.3, "#fff4cc");
}
export function water(c: Context, t: number) {
  c.save();
  c.globalCompositeOperation = "screen";
  for (let i = 0; i < 270; i++) {
    const x = 318 + ((i * 137.137) % 436),
      y = 302 + ((i * 41.2) % 103);
    if ((x > 487 && x < 640 && y < 343) || (x < 335 && y > 323)) continue;
    c.globalAlpha = 0.34 * Math.pow(Math.sin(t * 1.35 + i * 41), 4);
    c.fillStyle = "#ffae66";
    c.fillRect(x + Math.sin(i + t) * 4, y, 3 + (i % 13), 0.85);
  }
  c.restore();
}
// Particles follow a shallow arc in depth between chapter landmarks.
export function dissolve(c: Context, i: number, u: number) {
  const strength = Math.sin(Math.PI * u);
  if (strength < 0.01) return;
  c.save();
  c.globalCompositeOperation = "screen";
  for (let j = 0; j < 98; j++) {
    const k = (j % 14) / 13,
      r = Math.floor(j / 14) / 6;
    const points = [
      [125 + 495 * k, 412 + 49 * r],
      [398 - 337 * k, 291 + k * (108 - 54 * r)],
      [280 + 250 * k, 154 + 96 * k + r * 17],
      [100 + 579 * k, 242 - 145 * Math.pow(Math.cos(k * 3.14), 4) * r],
    ];
    const a = points[i],
      b = points[i + 1];
    const depth = 1 + strength * Math.sin(71 * j) * 0.21;
    const x = 384 + (a[0] + (b[0] - a[0]) * u - 384) * depth;
    const y = a[1] + (b[1] - a[1]) * u + strength * Math.cos(j * 57) * 65;
    c.globalAlpha = strength * (0.28 + (j % 6) * 0.09);
    dot(c, x, y, 1.1 * depth, "#ffc986");
  }
  c.restore();
}
