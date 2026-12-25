import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export type Frame = (time: number, phase: number, x: number) => void;
export type Paint = string | T.Material;
export const orange = "#ff7738",
  cream = "#f4ebda",
  navy = "#17243a",
  gold = "#ffba4b",
  glass = "#365c78";
export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export function surface(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const paint = new T.MeshBasicMaterial({ map });
  return { ctx, map, paint };
}
export function kit() {
  const mats = new Map<string, T.Material>();
  const cube = new T.BoxGeometry(),
    plane = new T.PlaneGeometry(),
    cylinder = new T.CylinderGeometry(1, 1, 1, 24);
  const ballGeo = new T.SphereGeometry(1, 16, 12);
  function mesh(
    p: T.Object3D,
    geo: T.BufferGeometry,
    m: Paint,
    x: number,
    y: number,
    z: number,
  ) {
    if (typeof m === "string" && !mats.has(m))
      mats.set(m, new T.MeshStandardMaterial({ color: m }));
    const o = new T.Mesh(geo, typeof m === "string" ? mats.get(m)! : m);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  }
  function box(
    p: T.Object3D,
    m: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
  ) {
    const o = mesh(
      p,
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : cube,
      m,
      x,
      y,
      z,
    );
    if (!r) o.scale.set(w, h, d);
    return o;
  }
  function panel(
    p: T.Object3D,
    m: Paint,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
  ) {
    const o = mesh(p, plane, m, x, y, z);
    o.scale.set(w, h, 1);
    return o;
  }
  function cyl(
    p: T.Object3D,
    m: Paint,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
  ) {
    const o = mesh(p, cylinder, m, x, y, z);
    o.scale.set(r, h, r);
    return o;
  }
  function ball(
    p: T.Object3D,
    m: Paint,
    x: number,
    y: number,
    z: number,
    r: number,
  ) {
    const o = mesh(p, ballGeo, m, x, y, z);
    o.scale.setScalar(r);
    return o;
  }
  function beam(p: T.Object3D, m: Paint, a: number[], b: number[], r: number) {
    const from = new T.Vector3(...a),
      to = new T.Vector3(...b),
      mid = from.clone().lerp(to, 0.5);
    const o = cyl(p, m, mid.x, mid.y, mid.z, r, from.distanceTo(to));
    o.quaternion.setFromUnitVectors(
      new T.Vector3(0, 1, 0),
      to.sub(from).normalize(),
    );
    return o;
  }
  function road(p: T.Object3D, m: Paint, path: T.Curve<T.Vector3>, r: number) {
    return mesh(p, new T.TubeGeometry(path, 100, r, 8, false), m, 0, 0, 0);
  }
  const sun = new T.MeshBasicMaterial({ color: "#ffb260" }),
    white = new T.MeshBasicMaterial({ color: "#fff6da" });
  const shine = surface(128, 128);
  const grad = shine.ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(1, "#ffffff00");
  shine.ctx.fillStyle = grad;
  shine.ctx.fillRect(0, 0, 128, 128);
  function shadow(
    p: T.Object3D,
    x: number,
    y: number,
    z: number,
    w: number,
    d: number,
  ) {
    const m = new T.MeshBasicMaterial({
      map: shine.map,
      transparent: true,
      color: "#120d1c",
      depthWrite: false,
      opacity: 0.86,
    });
    panel(p, m, x, y, z, w, d).rotation.x = -Math.PI / 2;
  }
  function sunset(p: T.Object3D, x: number, y: number, z: number, r: number) {
    const disc = mesh(p, new T.CircleGeometry(r, 64), sun.clone(), x, y, z);
    const flare = new T.Sprite(
      new T.SpriteMaterial({
        map: shine.map,
        color: "#ff763b",
        transparent: true,
        opacity: 0.52,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    flare.scale.setScalar(r * 5);
    flare.position.z = -0.04;
    disc.add(flare);
    disc.material.transparent = true;
    disc.renderOrder = 2;
    return disc;
  }
  // Batch repeated, stationary parts in their parent's coordinate space.
  function batch(p: T.Object3D) {
    const sets = new Map<string, T.Mesh[]>();
    for (const child of p.children) {
      if (!(child instanceof T.Mesh) || child.geometry !== cube) continue;
      const id = child.material.uuid;
      if (!sets.has(id)) sets.set(id, []);
      sets.get(id)!.push(child);
    }
    for (const list of sets.values()) {
      if (list.length < 4) continue;
      const inst = new T.InstancedMesh(cube, list[0].material, list.length);
      list.forEach((o, i) => {
        o.updateMatrix();
        inst.setMatrixAt(i, o.matrix);
        p.remove(o);
      });
      p.add(inst);
    }
  }
  return {
    mesh,
    box,
    cyl,
    ball,
    panel,
    beam,
    road,
    sun,
    white,
    shadow,
    sunset,
    batch,
  };
}
export type Kit = ReturnType<typeof kit>;
