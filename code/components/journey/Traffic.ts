// World units are metres. The road and viaduct converge at the same point
// on the glass. Render from the far end first to preserve occlusion.
type Point = [number, number];
const project = (x: number, y: number, z: number): Point => [
  401 + (x * 560) / z,
  289 + (y * 560) / z,
];

export function traffic(
  c: CanvasRenderingContext2D,
  plate: HTMLImageElement,
  time: number,
) {
  function face(color: string, ...points: Point[]) {
    c.fillStyle = color;
    c.beginPath();
    points.forEach(([x, y]) => c.lineTo(x, y));
    c.closePath();
    c.fill();
  }
  function surface(
    color: string,
    left: number,
    right: number,
    top: number,
    bottom: number,
    near: number,
    far: number,
  ) {
    face(
      color,
      project(left, top, near),
      project(right, top, near),
      project(right, bottom, far),
      project(left, bottom, far),
    );
  }
  function light(x: number, y: number, z: number, r: number) {
    const p = project(x, y, z);
    c.fillStyle = "#ff7951";
    c.shadowColor = "#ff2d00";
    c.shadowBlur = 3;
    c.fillRect(p[0], p[1], (r * 560) / z, (0.1 * 560) / z);
    c.shadowBlur = 0;
  }
  const colors = [
    "#c2c6c6",
    "#293445",
    "#626973",
    "#434e5a",
    "#bcc1c6",
    "#714843",
  ];
  const cars = [];
  for (let lane = 0; lane < 5; lane++)
    for (let i = 0; i < 16; i++) {
      const z =
        40 +
        ((time * (14 + lane * 1.4) +
          i * 34 +
          lane * 11 +
          Math.sin(i * 7 + lane) * 8) %
          544);
      cars.push({ x: 2.5 + lane * 3.25, z, paint: colors[(lane + 5 * i) % 6] });
    }
  for (const { x, z, paint } of cars.sort((a, b) => b.z - a.z)) {
    c.globalAlpha = Math.min(1, 170 / z);
    surface("#1c223595", x - 1.15, x + 1.2, 20, 20, z - 0.5, z + 4.3);
    surface("#283242", x - 0.96, x - 0.96, 19, 19.94, z, z + 4.2);
    surface(paint, x - 0.96, x + 0.96, 19.09, 19.09, z, z + 4.2);
    surface(paint, x - 0.96, x + 0.96, 19.03, 19.79, z, z);
    surface("#172333", x - 0.82, x + 0.82, 18.52, 19.06, z + 0.85, z);
    surface(paint, x - 0.81, x + 0.81, 18.49, 18.49, z + 0.83, z + 2.7);
    surface("#151922", x - 0.9, x - 0.61, 19.67, 20, z, z);
    surface("#151922", x + 0.61, x + 0.9, 19.67, 20, z, z);
    surface("#303640", x - 0.9, x + 0.9, 19.72, 19.89, z, z);
    surface("#ddd3bc", x - 0.23, x + 0.23, 19.33, 19.5, z, z);
    light(x - 0.88, 19.19, z, 0.38);
    light(x + 0.5, 19.19, z, 0.38);
  }
  c.globalAlpha = 1;
  c.save();
  c.beginPath();
  c.rect(39, 195, 364, 256);
  c.clip();
  // Two trains with staggered departures. The near one travels away.
  for (const [center, tail] of [
    [-24.6, 228 - ((time * 10 + 120) % 350)],
    [-21.2, ((time * 10 + 151) % 350) - 120],
  ]) {
    for (let j = 6; j >= 0; j--) {
      const z = tail + j * 19.4;
      if (z < 10 || z > 395) continue;
      const far = z + 19,
        L = center - 1.56,
        R = center + 1.56;
      c.globalAlpha = Math.min(1, 117 / z);
      surface("#222632", L, R, 6.07, 6.65, z, z);
      surface("#1a1f27", R, R, 6, 6.65, z, far);
      surface("#a09c98", L, R, 2.81, 2.81, z, far);
      surface("#797e84", L + 0.52, R - 0.52, 2.67, 2.67, z + 2, far - 2);
      surface("#928d89", R, R, 2.81, 6.11, z, far);
      surface("#324967", R, R, 4.91, 5.25, z, far);
      surface("#d4b59d", R, R, 2.91, 3.03, z, far);
      for (let d = 0; d < 4; d++) {
        const p = z + 0.25 + d * 4.64;
        surface("#54575e", R, R, 3.21, 6.04, p, p + 1.32);
        surface("#182934", R, R, 3.42, 4.67, p + 0.1, p + 1.21);
        surface("#233040", R, R, 3.42, 4.67, p + 1.65, p + 4.39);
        surface("#b69a76", R, R, 3.49, 3.6, p + 1.68, p + 4.36);
        surface("#67646a", R, R, 3.39, 4.72, p + 2.97, p + 3.08);
      }
      if (j > 0) {
        surface("#383c41", L, R, 2.9, 6, z, z);
        continue;
      }
      surface("#8e8885", L, R, 2.81, 6.09, z, z);
      surface("#152833", L + 0.17, R - 0.17, 3.04, 5.25, z, z);
      surface("#3c4650", L + 0.3, R - 0.3, 3.56, 4.92, z, z);
      surface("#db9248", center - 0.43, center + 0.43, 3.23, 3.36, z, z);
      surface("#304768", L, R, 5.75, 5.98, z, z);
      light(L + 0.23, 5.42, z, 0.4);
      light(R - 0.64, 5.42, z, 0.4);
    }
  }
  c.restore();
  // The overhead supports sit between the train and the glass.
  for (const [x, y, w, h] of [
    [134, 273, 8, 130],
    [279, 284, 4, 69],
    [335, 287, 3, 38],
  ]) {
    c.drawImage(
      plate,
      (x * plate.width) / 768,
      (y * plate.height) / 512,
      (w * plate.width) / 768,
      (h * plate.height) / 512,
      x,
      y,
      w,
      h,
    );
  }
}
