import * as T from "three";
import {
  group,
  surface,
  cream,
  navy,
  glass,
  orange,
  gold,
  type Kit,
  type Frame,
} from "./miniatures";

function vehicle(parent: T.Group, k: Kit, color: string, rv = false) {
  const car = group(parent);
  k.box(car, color, 0, 0.14, 0, 0.55, 0.145, 0.23, 0.04);
  k.box(
    car,
    color,
    -0.025,
    0.245,
    0,
    rv ? 0.49 : 0.32,
    rv ? 0.24 : 0.135,
    0.22,
    0.035,
  );
  k.box(car, glass, 0, rv ? 0.29 : 0.246, 0, 0.25, 0.083, 0.226);
  k.box(car, k.white, 0.275, 0.14, 0, 0.014, 0.045, 0.18);
  for (const x of [-0.17, 0.17])
    for (const z of [-0.12, 0.12])
      k.cyl(car, navy, x, 0.075, z, 0.066, 0.042).rotation.x = Math.PI / 2;
  return car;
}
export function canada(desk: T.Group, k: Kit, frames: Frame[]) {
  const { box, ball, cyl, mesh, road, sun, white } = k;
  const land = group(desk, 0, 0.43, 1.03);
  box(land, "#285552", 0, 0, 0, 4.46, 0.18, 2.36, 0.08);
  box(land, "#7fba85", 0, 0.1, 0, 4.45, 0.12, 2.35, 0.056);
  cyl(land, "#41b4bd", 0.42, 0.16, -0.35, 0.51, 0.025).scale.x = 0.79;
  for (const [x, z, h] of [
    [-0.1, -0.71, 0.9],
    [-0.65, -0.79, 0.68],
    [0.49, -0.89, 0.62],
  ]) {
    mesh(land, new T.ConeGeometry(0.56, h, 6), "#61798b", x, 0.16 + h / 2, z);
    mesh(
      land,
      new T.ConeGeometry(0.19, h * 0.34, 6),
      cream,
      x,
      0.16 + h * 0.83,
      z,
    );
  }
  const pine = new T.ConeGeometry(0.15, 0.4, 7);
  for (let i = 0; i < 19; i++) {
    const x = -2 + ((i * 1.361) % 4),
      z = i % 2 ? -0.95 : 0.96;
    cyl(land, "#804332", x, 0.28, z, 0.033, 0.23);
    mesh(land, pine, i % 3 ? "#166357" : "#338462", x, 0.49, z).scale.y =
      0.7 + (i % 4) * 0.18;
  }
  const points = [
    [-1.85, -0.5],
    [-1.42, 0.16],
    [-0.56, 0.56],
    [0.16, 0.3],
    [0.9, 0.45],
    [1.46, 0.12],
    [1.8, -0.55],
  ];
  const route = new T.CatmullRomCurve3(
    points.map(([x, z]) => new T.Vector3(x, 0.16, z)),
  );
  road(land, "#414856", route, 0.109);
  for (let i = 0; i < 25; i++) {
    const p = route.getPointAt(i / 25);
    box(land, white, p.x, 0.27, p.z, 0.047, 0.01, 0.032);
  }
  const van = vehicle(land, k, cream, true);
  box(van, orange, 0, 0.19, 0, 0.52, 0.046, 0.238);
  const pins = points
    .filter((_, i) => i % 3 === 0)
    .map(([x, z], i) => {
      const g = group(land, x, 0.24, z);
      cyl(g, sun, 0, 0.34, 0, 0.022, 0.66);
      ball(g, orange, 0, 0.73, 0, 0.16);
      ball(g, white, 0, 0.74, 0.132, 0.066);
      g.userData.label = ["RV storage", "Lakeside stop", "Caravan park"][i];
      return g;
    });
  frames.push((t, phase) => {
    const u = 0.5 - 0.499 * Math.cos(t * 0.56 + 1.15);
    const p = route.getPointAt(u),
      a = route.getTangentAt(u);
    van.position.set(p.x, 0.266, p.z);
    van.rotation.y =
      Math.atan2(-a.z, a.x) + (Math.sin(t * 0.56 + 1.15) < 0 ? Math.PI : 0);
    pins.forEach((g, i) => (g.position.y = 0.23 + 0.06 * Math.cos(t * 2 + i)));
    const lift = T.MathUtils.smoothstep(phase, -0.4, -0.01);
    land.position.y = 0.42 + Math.sin(t) * 0.032 + (1 - lift) * 0.8;
    land.position.z = 1.06 - (1 - lift) * 2.2;
    land.scale.set(lift, lift, lift);
    land.rotation.x = (1 - lift) * 1.14;
  });
  return pins;
}

export function noida(root: T.Group, k: Kit, frames: Frame[]) {
  const { box, cyl, ball, sun, batch } = k;
  const city = group(root, 0, -1.45, 0);
  box(city, "#25354c", 0, -0.18, 0, 7, 0.35, 3.88, 0.11);
  const light = k.sunset(city, -1.12, 2.55, -1.95, 1.15);
  const towers: T.Group[] = [];
  const facade = surface(128, 256);
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 8; j++) {
      facade.ctx.fillStyle = "#263e58";
      facade.ctx.fillRect(j * 16, i * 16, 16, 16);
      facade.ctx.fillStyle =
        Math.cos(i * 15 + j * 66) > 0.56
          ? "#ffbc77"
          : i % 2
            ? "#47658a"
            : "#55789c";
      facade.ctx.fillRect(j * 16 + 1, i * 16 + 2, 13, 10);
    }
  for (let i = 0; i < 11; i++) {
    const x = i < 7 ? (i - 3) * 0.96 : (i - 8.5) * 1.48;
    const z = i < 7 ? -1.34 : -0.44,
      h = [1.36, 2.31, 1.58, 3.01, 3.64, 2.77, 1.62, 1.28, 1.07, 1.62, 1.83][i];
    const g = group(city, x, 0, z);
    towers.push(g);
    box(g, glass, 0, h / 2, 0, 0.78, h, 0.74);
    k.panel(g, facade.paint, 0, h / 2, 0.372, 0.74, h - 0.05);
    k.panel(g, facade.paint, 0.391, h / 2, 0, 0.71, h - 0.05).rotation.y =
      Math.PI / 2;
    box(g, navy, 0, h, 0, 0.83, 0.08, 0.8);
    box(g, glass, 0, h + 0.09, 0, 0.53, 0.17, 0.43);
    if (h > 2) {
      cyl(g, cream, 0, h + 0.36, 0, 0.016, 0.6);
      ball(g, sun, 0, h + 0.68, 0, 0.036);
    }
  }
  for (let i = -3; i <= 3; i++) {
    cyl(city, "#8393ac", i, 0.45, 0.53, 0.08, 0.9);
    box(city, cream, i, 0.87, 0.53, 0.12, 0.12, 0.48);
  }
  box(city, glass, 0, 0.98, 0.53, 6.98, 0.17, 0.51);
  box(city, sun, 0, 0.99, 0.79, 6.96, 0.027, 0.02);
  const train = group(city, 0, 1.26, 0.53);
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.15;
    box(train, cream, x, 0, 0, 1.12, 0.34, 0.39, 0.06);
    box(train, "#e64836", x, -0.083, 0.197, 1.06, 0.043, 0.01);
    for (let j = -2; j <= 2; j++)
      box(train, navy, x + j * 0.194, 0.04, 0.2, 0.155, 0.117, 0.013);
  }
  box(train, navy, 1.704, 0.025, 0, 0.02, 0.15, 0.32);
  batch(train);
  box(city, navy, 0, 0.017, 1.31, 6.92, 0.035, 1);
  for (let i = 0; i < 18; i++)
    box(city, cream, -3.32 + i * 0.39, 0.041, 1.31, 0.19, 0.014, 0.023);
  const cars = [gold, cream, orange, cream, glass].map((c) =>
    vehicle(city, k, c),
  );
  batch(city);
  frames.push((t, v) => {
    light.position.y = 2.46 - v * 1.1;
    towers.forEach((o, i) => {
      const s = T.MathUtils.smoothstep(v, -0.58 + i * 0.008, -0.06);
      o.scale.y = 0.025 + 0.975 * s;
      o.position.z = (i < 7 ? -1.34 : -0.44) + (1 - s) * 1.7;
    });
    train.position.x = Math.sin(t * 0.6) * 1.73;
    cars.forEach((o, i) => {
      const dir = i % 2 ? -1 : 1;
      o.position.set(
        dir * (((i * 1.06 + t * 1.36) % 6.32) - 3.16),
        0.04,
        dir === 1 ? 1.56 : 1.09,
      );
      o.rotation.y = dir === 1 ? 0 : Math.PI;
    });
  });
}

export function kolkata(root: T.Group, k: Kit, frames: Frame[]) {
  const { box, beam, sun, batch } = k;
  const river = group(root, 0, -1.16, 0);
  const disk = k.sunset(river, 1.1, 2.31, -1.92, 1.14);
  box(river, "#204866", 0, -0.16, 0, 7, 0.29, 3.92, 0.09);
  const reflection = group(river);
  for (let i = 0; i < 70; i++) {
    const x = Math.sin(i * 73) * 3.18;
    box(
      reflection,
      Math.abs(x - 1.12) < 0.72 ? sun : "#427598",
      x,
      0,
      1.74 * Math.cos(i * 13),
      0.12 + (i % 6) * 0.06,
      0.013,
      0.028,
    );
  }
  batch(reflection);
  const shore = group(river);
  for (let i = 0; i < 24; i++) {
    const h = 0.27 + 0.66 * Math.pow(Math.sin(i * 31), 4),
      x = (i - 11.5) * 0.282;
    box(shore, navy, x, h / 2, -1.57, 0.28, h, 0.39);
    box(shore, sun, x, h * 0.68, -1.37, 0.124, 0.04, 0.018);
  }
  batch(shore);
  const bridge = group(river, 0, 0, 0.13);
  for (const x of [-2.08, 2.08]) {
    box(bridge, "#748296", x, 0.49, 0, 0.42, 0.98, 0.9);
    box(bridge, navy, x, 0.19, 0, 0.6, 0.33, 1);
  }
  box(bridge, navy, 0, 1, 0, 6.74, 0.14, 0.62);
  box(bridge, sun, 0, 0.971, 0.316, 6.72, 0.025, 0.012);
  const levels = [
    1.13, 1.49, 1.98, 2.68, 2.26, 1.98, 1.76, 1.65, 1.6, 1.6, 1.65, 1.76, 1.98,
    2.26, 2.68, 1.98, 1.49, 1.13,
  ];
  const truss = group(bridge, 0, 1.05, 0);
  for (const z of [-0.29, 0.29]) {
    levels.forEach((h, i) => {
      const x = (i - 8.5) * 0.38,
        y = h - 1.05;
      beam(truss, cream, [x, 0, z], [x, y, z], 0.022);
      if (!i) return;
      beam(truss, cream, [x - 0.38, levels[i - 1] - 1.05, z], [x, y, z], 0.042);
      beam(
        truss,
        "#b0b9cf",
        [x - 0.38, i % 2 ? 0 : levels[i - 1] - 1.05, z],
        [x, i % 2 ? y : 0, z],
        0.019,
      );
      if (z > 0) beam(truss, glass, [x, y, -z], [x, y, z], 0.025);
    });
  }
  for (let i = 0; i < 16; i++)
    k.ball(bridge, sun, -3.04 + i * 0.405, 1.065, 0.306, 0.025);
  const taxi = vehicle(bridge, k, "#ffc41b");
  taxi.scale.setScalar(0.86);
  const boat = group(river, 0, 0.1, 1.13);
  box(boat, "#7b4535", 0, 0, 0, 0.98, 0.15, 0.32, 0.07);
  box(boat, cream, 0, 0.14, 0, 0.59, 0.19, 0.27);
  box(boat, orange, 0, 0.25, 0, 0.68, 0.055, 0.32);
  for (let i = -1; i <= 1; i++)
    box(boat, glass, i * 0.17, 0.155, 0.139, 0.11, 0.098, 0.01);
  const birds = [0, 1, 2].map((i) => {
    const g = group(river, -1 + i * 0.42, 2.91 + (i % 2) * 0.18, -1);
    for (const d of [-1, 1])
      beam(g, navy, [0, 0, 0], [d * 0.115, 0.07, 0], 0.016);
    return g;
  });
  frames.push((t, v, x) => {
    truss.scale.y = 0.015 + 0.985 * T.MathUtils.smoothstep(v, -0.47, -0.035);
    taxi.position.set(((t * 0.87) % 5.88) - 2.94, 1.08, 0.04);
    boat.position.x = Math.sin(t * 0.36) * 2.43;
    boat.rotation.z = Math.sin(t * 2) * 0.042;
    reflection.position.x = 0.07 * Math.sin(t * 2) + x * 0.11;
    disk.position.y = 2.22 - v * 1.8;
    disk.material.opacity = 1 - Math.max(v, 0);
    disk.visible = v < 0.98;
    birds.forEach(
      (b, i) => (b.position.x = -1 + i * 0.42 + Math.sin(t * 0.35) * 1.25),
    );
  });
}
