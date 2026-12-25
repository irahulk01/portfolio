import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Each mesh is a separate moving part. All five models share the same camera.
export function model(kind: string) {
  const root = new T.Group();
  const material = (color: number, metalness = 0.48, roughness = 0.26) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const enamel = material(0xe0eaff, 0.23),
    steel = material(0x405674),
    ink = material(0x162339);
  const orange = material(0xff5615, 0.22);
  orange.emissive.setHex(0x711401);
  const light = new T.MeshBasicMaterial({ color: 0xffae55 });
  const ice = new T.MeshBasicMaterial({ color: 0x83e8fc });
  function part(g: T.BufferGeometry, m: T.Material, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(g, m);
    mesh.position.set(x, y, z);
    root.add(mesh);
    return mesh;
  }
  function box(
    w: number,
    h: number,
    d: number,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    r = 0.055,
  ) {
    return part(new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);
  }
  function ring(
    r: number,
    t: number,
    m: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    return part(new T.TorusGeometry(r, t, 12, 96), m, x, y, z);
  }
  function ball(r: number, m: T.Material, x: number, y: number, z: number) {
    return part(new T.SphereGeometry(r, 28, 18), m, x, y, z);
  }
  function line(a: T.Vector3, b: T.Vector3, r: number, m: T.Material) {
    const center = a.clone().lerp(b, 0.5);
    const rod = part(
      new T.CylinderGeometry(r, r, a.distanceTo(b), 10),
      m,
      center.x,
      center.y,
      center.z,
    );
    rod.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      b.clone().sub(a).normalize(),
    );
  }
  switch (kind) {
    case "earning-beats": {
      const points = [
        0.63, 1.03, 0.82, 1.51, 1.85, 1.47, 2.15, 2.44, 2.28, 2.83, 3.24,
      ].map((h, i) => {
        const x = (i - 5) * 0.36;
        box(0.27, h, 0.58, i > 8 ? orange : steel, x, h / 2 - 1.55, 0);
        box(0.27, 0.035, 0.58, light, x, h - 1.55, 0);
        return new T.Vector3(x, h - 1.23, 0.36);
      });
      points.forEach((p, i) => {
        if (i) line(points[i - 1], p, 0.025, light);
        ball(i === 10 ? 0.115 : 0.05, light, p.x, p.y, p.z);
      });
      break;
    }
    case "storage-discovery": {
      for (let i = -2; i <= 2; i++)
        for (let j = -2; j <= 2; j++) {
          const h = 0.14 + 0.46 * Math.pow(Math.sin(17 * i + 11 * j), 4);
          box(
            0.56,
            h,
            0.56,
            i === 0 && j === 0 ? orange : steel,
            i * 0.63,
            -1.08 + h / 2,
            j * 0.63,
          );
        }
      for (let i = 1; i <= 3; i++)
        ring(0.43 * i, 0.014, light, 0, -0.47 + i * 0.03, 0).rotation.x =
          Math.PI / 2;
      const pin = new T.Shape();
      pin.moveTo(0, -0.45);
      pin.bezierCurveTo(-0.12, -0.16, -0.75, 0.38, -0.75, 0.95);
      pin.absarc(0, 0.95, 0.75, Math.PI, 0, true);
      pin.bezierCurveTo(0.75, 0.38, 0.12, -0.16, 0, -0.45);
      const hole = new T.Path();
      hole.absarc(0, 0.95, 0.34, 0, 2 * Math.PI, false);
      pin.holes.push(hole);
      part(
        new T.ExtrudeGeometry(pin, {
          depth: 0.24,
          bevelSize: 0.045,
          bevelThickness: 0.05,
          bevelSegments: 4,
        }),
        orange,
        0,
        0,
        -0.12,
      );
      ring(0.34, 0.022, light, 0, 0.95, 0.18);
      break;
    }
    case "game-dashboard": {
      const pad = new T.Shape();
      pad.moveTo(-1, 0.85);
      pad.lineTo(1, 0.85);
      pad.bezierCurveTo(1.65, 0.85, 1.95, -0.85, 1.75, -1.08);
      pad.bezierCurveTo(1.34, -1.49, 0.96, -0.42, 0.56, -0.42);
      pad.lineTo(-0.56, -0.42);
      pad.bezierCurveTo(-0.96, -0.42, -1.34, -1.49, -1.75, -1.08);
      pad.bezierCurveTo(-1.95, -0.85, -1.65, 0.85, -1, 0.85);
      for (const [z, m] of [
        [-0.38, ink],
        [-0.1, orange],
        [0.06, enamel],
      ] as const)
        part(
          new T.ExtrudeGeometry(pad, {
            depth: 0.1,
            bevelSize: 0.09,
            bevelThickness: 0.09,
            bevelSegments: 6,
          }),
          m,
          0,
          0.12,
          z,
        );
      box(0.8, 0.26, 0.15, ink, -0.99, 0.32, 0.32);
      box(0.26, 0.8, 0.16, ink, -0.99, 0.32, 0.32);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        part(
          new T.CylinderGeometry(0.14, 0.145, 0.15, 32),
          i % 2 ? orange : ink,
          0.99 + Math.cos(a) * 0.33,
          0.32 + Math.sin(a) * 0.33,
          0.32,
        ).rotation.x = Math.PI / 2;
      }
      for (const x of [-0.44, 0.44]) {
        ring(0.22, 0.045, steel, x, -0.075, 0.31);
        ball(0.19, ink, x, -0.075, 0.33);
      }
      box(0.38, 0.065, 0.06, light, 0, 0.53, 0.28);
      break;
    }
    case "zamplia": {
      const nodes = Array.from({ length: 52 }, (_, i) => {
        const y = 1 - (i + 0.5) / 26,
          r = Math.sqrt(1 - y * y);
        return new T.Vector3(
          Math.cos(i * 2.4) * r,
          y,
          Math.sin(i * 2.4) * r,
        ).multiplyScalar(1.57);
      });
      nodes.forEach((p, i) => {
        ball(i % 5 ? 0.065 : 0.124, i % 5 ? ice : orange, p.x, p.y, p.z);
        for (let j = 0; j < i; j++)
          if (nodes[j].distanceTo(p) < 0.87) line(p, nodes[j], 0.011, steel);
      });
      ball(0.57, orange, 0, 0, 0);
      ring(1.94, 0.019, light, 0, 0, 0).rotation.set(1.23, 0.1, -0.35, "ZXY");
      break;
    }
    case "sarkari-filing": {
      for (let i = 0; i < 4; i++)
        box(
          2.08,
          2.82,
          0.13,
          i === 3 ? enamel : steel,
          (i - 1.5) * 0.12,
          (i - 1.5) * 0.09,
          (i - 1.5) * 0.32,
          0.065,
        ).rotation.z = (3 - i) * 0.11;
      box(0.83, 0.21, 0.05, orange, -0.16, 1.08, 0.56);
      for (let i = 0; i < 5; i++)
        box(
          i === 4 ? 0.81 : 1.49,
          0.065,
          0.05,
          steel,
          i === 4 ? -0.16 : 0.18,
          0.62 - i * 0.24,
          0.56,
        );
      part(
        new T.CylinderGeometry(0.64, 0.64, 0.22, 64),
        orange,
        1,
        -0.8,
        0.72,
      ).rotation.x = Math.PI / 2;
      const check = [
        new T.Vector3(0.65, -0.78, 0.86),
        new T.Vector3(0.91, -1.02, 0.86),
        new T.Vector3(1.36, -0.57, 0.86),
      ];
      line(check[0], check[1], 0.057, enamel);
      line(check[1], check[2], 0.057, enamel);
      break;
    }
    default:
      part(new T.TorusKnotGeometry(1.06, 0.29, 240, 24), orange);
      part(
        new T.TorusKnotGeometry(1.06, 0.298, 180, 8),
        new T.MeshBasicMaterial({
          color: 0xffad5d,
          wireframe: true,
          transparent: true,
          opacity: 0.28,
        }),
      );
  }
  return root;
}
