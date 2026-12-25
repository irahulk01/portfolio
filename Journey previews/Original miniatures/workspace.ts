import * as T from "three";
import {
  group,
  surface,
  cream,
  navy,
  gold,
  orange,
  glass,
  type Kit,
  type Frame,
} from "./miniatures";

function display(mac: boolean) {
  const { ctx: c, map, paint } = surface(768, 456);
  const lines = [
    "async function saveScore(player, score) {",
    "  const game = await session(player);",
    "  await game.update({ score });",
    "  return { status: 'saved' };",
    "}",
    "",
    "POST   /game/score       200 OK",
    "GET    /leaderboard      200 OK",
  ];
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  });
  let last = -1;
  function render(t: number) {
    const step = Math.floor(t * 10);
    if (last === step) return;
    last = step;
    const rect = (
      x: number,
      y: number,
      w: number,
      h: number,
      color: string,
    ) => {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
    };
    const text = (
      s: string,
      x: number,
      y: number,
      color: string,
      size = 23,
    ) => {
      c.fillStyle = color;
      c.font = "bold " + size + "px monospace";
      c.fillText(s, x, y);
    };
    rect(0, 0, 768, 456, "#11203b");
    rect(0, 0, 768, 64, "#243857");
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(28 + i * 24, 31, 7, 0, 7);
      c.fillStyle = [orange, gold, "#4cdac8"][i];
      c.fill();
    }
    text(
      mac ? "StorTrack   /   Canada" : "server.js   /   game-api",
      114,
      40,
      cream,
      26,
    );
    if (!mac) {
      let length = 65 + ((step * 3) % 175);
      lines.forEach((s, i) => {
        text(String(i + 1), 25, 115 + i * 42, "#7586ac");
        text(
          s.slice(0, Math.max(0, length)),
          74,
          115 + i * 42,
          ["#ffab77", "#a9eaff", "#d4c4ff", "#7febca"][i % 4],
        );
        length -= s.length;
      });
    } else {
      text(clock.format(new Date()), 650, 40, cream, 28);
      rect(232, 64, 536, 392, "#8cd4e0");
      for (let i = 0; i < 9; i++) {
        c.fillStyle = i % 2 ? "#9cc6a5" : "#c4d7b4";
        c.beginPath();
        c.ellipse(345 + i * 50, 160 + (i % 3) * 85, 122, 90, i, 0, 7);
        c.fill();
      }
      c.beginPath();
      c.moveTo(240, 390);
      c.bezierCurveTo(355, 75, 520, 462, 760, 112);
      c.strokeStyle = "#fff4cf";
      c.lineWidth = 10;
      c.stroke();
      ["Search Canada", "Storage", "RV parks", "Routes"].forEach((s, i) => {
        rect(
          15,
          95 + i * 75,
          200,
          54,
          i === Math.floor(t % 4) ? "#cc512c" : "#284261",
        );
        text(s, 24, 129 + i * 75, cream);
      });
      for (const [x, y] of [
        [320, 275],
        [510, 284],
        [684, 201],
      ]) {
        c.beginPath();
        c.arc(x, y, 16 + Math.sin(t * 3) * 3, 0, 7);
        c.fillStyle = "#fa5722";
        c.fill();
        c.strokeStyle = cream;
        c.lineWidth = 5;
        c.stroke();
      }
    }
    map.needsUpdate = true;
  }
  return { paint, render };
}
export function workspace(
  root: T.Group,
  k: Kit,
  mac: boolean,
  frames: Frame[],
) {
  const { mesh, box, cyl, panel, ball, sun, shadow, batch } = k;
  const desk = group(root, 0, -1.04, 0);
  const wood = surface(1024, 512);
  for (let i = 0; i < 512; i++) {
    wood.ctx.fillStyle =
      "hsl(23,42%," +
      (37 + Math.sin(i * 24) * 3 + Math.cos(i * 0.16) * 4) +
      "%)";
    wood.ctx.fillRect(0, i, 1024, 1);
  }
  const oak = new T.MeshStandardMaterial({ map: wood.map });
  box(desk, oak, 0, -0.17, 0, 6.9, 0.34, 4.15, 0.12);
  box(desk, "#472c2d", 0, -0.37, 0, 6.65, 0.1, 3.9, 0.04);
  // Sunset behind the mullions, with the same desk and cup in both rooms.
  const pane = surface(256, 256),
    gradient = pane.ctx.createLinearGradient(0, 0, 0, 256);
  gradient.addColorStop(0, mac ? "#244772" : "#af6374");
  gradient.addColorStop(0.7, mac ? "#d58082" : "#ffab59");
  gradient.addColorStop(1, "#ffda86");
  pane.ctx.fillStyle = gradient;
  pane.ctx.fillRect(0, 0, 256, 256);
  pane.ctx.fillStyle = "#ffe2a1";
  pane.ctx.beginPath();
  pane.ctx.arc(78, 161, 38, 0, 7);
  pane.ctx.fill();
  const windowFrame = group(desk, -1.78, 0, -1.96);
  panel(windowFrame, pane.paint, 0, 1.55, 0, 3.15, 3.1);
  for (let i = -1; i <= 1; i++)
    box(windowFrame, navy, i * 1.55, 1.55, 0.04, 0.095, 3.2, 0.12);
  for (const y of [0, 1.47, 3.1])
    box(windowFrame, navy, 0, y, 0.04, 3.22, 0.1, 0.14);
  box(windowFrame, "#794433", 0, 0.09, 0.14, 3.35, 0.14, 0.35, 0.03);
  const laptop = group(desk, 0, 0.02, -0.27);
  const body = mac ? "#b6c6d6" : "#364254";
  shadow(desk, 0, 0.006, -0.1, 5.6, 3.7);
  box(laptop, body, 0, 0.08, 0, 3.64, 0.15, 2.13, 0.075);
  box(laptop, "#63758a", 0, 0.157, 0.68, 1.36, 0.014, 0.61, 0.006);
  const keys = group(laptop, 0, 0.165, -0.37);
  function keyboard(
    g: T.Group,
    rows: number,
    cols: number,
    w: number,
    d: number,
  ) {
    for (let i = 0; i < rows; i++)
      for (let j = 0; j < cols; j++)
        box(
          g,
          "#101827",
          (j - (cols - 1) * 0.5) * w,
          0.015,
          (i - (rows - 1) * 0.5) * d,
          w * 0.87,
          0.043,
          d * 0.8,
        );
    batch(g);
  }
  keyboard(keys, 5, 14, 0.23, 0.23);
  const lid = group(laptop, 0, 0.13, -1.01);
  lid.rotation.x = -0.19;
  box(lid, body, 0, 1.17, 0, 3.64, 2.36, 0.11, 0.055);
  box(lid, "#080f19", 0, 1.17, 0.058, 3.56, 2.3, 0.022);
  const screen = display(mac);
  panel(lid, screen.paint, 0, 1.2, 0.074, 3.4, 2.02);
  if (mac) box(lid, "#080f19", 0, 2.19, 0.08, 0.35, 0.085, 0.015);
  else {
    const logo = surface(128, 128);
    logo.ctx.fillStyle = "#d6e2f0";
    logo.ctx.beginPath();
    logo.ctx.arc(64, 64, 62, 0, 7);
    logo.ctx.fill();
    logo.ctx.fillStyle = "#1c2837";
    logo.ctx.font = "italic bold 86px sans-serif";
    logo.ctx.fillText("hp", 10, 86);
    logo.paint.transparent = true;
    panel(lid, logo.paint, 0, 0.098, 0.087, 0.18, 0.18);
  }
  const mug = group(desk, 2.49, 0, 0.6);
  shadow(desk, 2.5, 0.012, 0.62, 1.8, 1.3);
  cyl(mug, cream, 0, 0.37, 0, 0.37, 0.73);
  cyl(mug, "#442723", 0, 0.738, 0, 0.326, 0.015);
  mesh(mug, new T.TorusGeometry(0.208, 0.058, 10, 30), cream, 0.39, 0.39, 0);
  const steam = Array.from({ length: 9 }, () =>
    ball(
      mug,
      new T.MeshBasicMaterial({
        transparent: true,
        opacity: 0.23,
        depthWrite: false,
      }),
      0,
      0,
      0,
      0.04,
    ),
  );
  const dust = Array.from({ length: 34 }, (_, i) =>
    ball(
      desk,
      sun,
      Math.sin(4 * i) * 3,
      0,
      Math.cos(7 * i) * 1.7,
      0.006 + (i % 3) * 0.004,
    ),
  );
  frames.push((t, _, x) => {
    screen.render(t);
    steam.forEach((s, i) => {
      const u = (i / 9 + t * 0.46) % 1;
      s.position.set(
        Math.sin(i + t) * 0.07 + x * u * 0.18,
        0.8 + u * 0.84,
        Math.cos(i) * 0.065,
      );
      s.material.opacity = (1 - u) * 0.32;
      s.scale.setScalar(0.03 + u * 0.055);
    });
    dust.forEach(
      (o, i) => (o.position.y = 0.35 + ((i * 0.62 + t * 0.09) % 2.4)),
    );
  });
  if (mac) return desk;
  const extra = group(desk, -0.18, 0.06, 1.46);
  box(extra, glass, 0, 0, 0, 3.45, 0.115, 0.92, 0.05);
  const caps = group(extra, 0, 0.06, 0);
  keyboard(caps, 4, 14, 0.235, 0.205);
  const hot = box(extra, sun, 0, 0.11, 0, 0.19, 0.03, 0.15);
  const phone = group(desk, -2.47, 0.07, 1.02);
  phone.rotation.y = 0.21;
  box(phone, navy, 0, 0, 0, 0.84, 0.13, 1.61, 0.065);
  const game = surface(180, 344);
  panel(phone, game.paint, 0, 0.07, 0, 0.747, 1.47).rotation.x = -Math.PI / 2;
  const pulse = ball(desk, sun, 0, 0, 0, 0.05);
  const path = new T.QuadraticBezierCurve3(
    new T.Vector3(-1.5, 1.13, -1.28),
    new T.Vector3(-2.69, 1.65, 0),
    new T.Vector3(-2.5, 0.19, 1),
  );
  k.road(desk, orange, path, 0.009);
  frames.push((t, phase) => {
    const c = game.ctx;
    c.fillStyle = "#195886";
    c.fillRect(0, 0, 180, 344);
    c.fillStyle = "#80d1f8";
    for (let i = 0; i < 11; i++)
      c.fillRect((i * 47) % 174, (t * 85 + i * 43) % 340, 5, 8);
    c.fillStyle = "#ffb144";
    c.fillRect(48 + Math.sin(t * 3) * 41, 250, 73, 17);
    c.fillStyle = cream;
    c.beginPath();
    c.arc(95 + Math.cos(t * 2) * 48, 140 + Math.sin(3 * t) * 88, 13, 0, 7);
    c.fill();
    c.font = "bold 26px monospace";
    c.fillText("SCORE " + Math.floor(t * 3), 9, 41);
    game.map.needsUpdate = true;
    pulse.position.copy(path.getPoint((t * 0.65) % 1));
    hot.position.x = (((Math.floor(t * 7) * 5) % 14) - 6.5) * 0.235;
    caps.scale.y = 1 + phase * 9;
  });
  return desk;
}
