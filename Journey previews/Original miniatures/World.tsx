import { useEffect, useRef, type RefObject } from "react";
import * as T from "three";
import { group, kit, type Frame } from "./miniatures";
import { workspace } from "./workspace";
import { canada, kolkata, noida } from "./landscapes";

export default function World({
  progress,
  onFail,
}: {
  progress: RefObject<number>;
  onFail: (failed: boolean) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const hint = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({
        canvas: node,
        alpha: true,
        antialias: true,
      });
    } catch {
      onFail(true);
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-4, 4, 3, -3, 0.01, 60);
    const k = kit();
    const chapters = [0, 1, 2, 3].map(() => ({
      root: group(scene),
      frames: [] as Frame[],
    }));
    const [home, city, remote, river] = chapters;
    workspace(home.root, k, false, home.frames);
    noida(city.root, k, city.frames);
    const pins = canada(
      workspace(remote.root, k, true, remote.frames),
      k,
      remote.frames,
    );
    kolkata(river.root, k, river.frames);
    const sky = new T.HemisphereLight(0xfff4df, 0x7d96de, 1.72);
    const rim = new T.DirectionalLight(0xff974c, 2.4);
    rim.position.set(-4, 4, -3);
    const fill = new T.DirectionalLight(0xbddaff, 1.42);
    fill.position.set(4, 4, 3);
    const glow = new T.PointLight(0xff8845, 5.5, 7);
    glow.position.set(-2, 1, -1.2);
    scene.add(sky, rim, fill, glow);
    // A travelling grid links keys, windows, screen pixels and steelwork.
    const grid = new T.InstancedMesh(new T.BoxGeometry(), k.sun, 56);
    grid.frustumCulled = false;
    scene.add(grid);
    const sample = new T.Object3D();
    function assemble(value: number) {
      const i = Math.floor(value),
        u = T.MathUtils.smoothstep(value - i, 0.23, 0.77);
      grid.visible = u > 0 && u < 1;
      if (!grid.visible) return;
      for (let j = 0; j < 56; j++) {
        const x = (j % 14) - 6.5,
          z = Math.floor(j / 14) - 1.5;
        const h = 1.32 + Math.cos(x * 5) * 0.83;
        const key = [x * 0.235, -0.86, 1.46 + z * 0.2],
          building = [x * 0.45, h * 0.67 + z * 0.34 - 0.66, -0.42];
        const pixel = [x * 0.216, 0.32 + z * 0.25, -1.36];
        const girder = [
          x * 0.45,
          0.34 + 1.2 * Math.exp(-Math.pow(Math.abs(x) - 4.5, 2)) + z * 0.16,
          0.18,
        ];
        const a = [key, building, pixel][i],
          b = [building, pixel, girder][i];
        sample.position.fromArray(a).lerp(new T.Vector3(...b), u);
        sample.position.y += Math.sin(Math.PI * u) * Math.sin(j * 23) * 0.28;
        sample.scale
          .set(0.18, i === 0 ? 0.34 : 0.13, 0.12)
          .multiplyScalar(Math.sin(Math.PI * u));
        sample.rotation.x = u * Math.PI;
        sample.updateMatrix();
        grid.setMatrixAt(j, sample.matrix);
      }
      grid.instanceMatrix.needsUpdate = true;
    }
    const resize = new ResizeObserver(() => {
      const w = node.clientWidth,
        h = node.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const width = Math.max(8.7, (6.1 * w) / h);
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = (width * h) / w / 2;
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
    });
    resize.observe(node);
    const pointer = new T.Vector2(),
      target = new T.Vector2();
    const raycaster = new T.Raycaster();
    let hovering = false;
    function move(e: PointerEvent) {
      const rect = node.getBoundingClientRect();
      target.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((e.clientY - rect.top) / rect.height) * 2,
      );
      hovering = true;
    }
    function reset() {
      hovering = false;
      target.set(0, 0);
    }
    function fail() {
      onFail(true);
    }
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerdown", move);
    node.addEventListener("pointerleave", reset);
    node.addEventListener("webglcontextlost", fail);
    let prev = -1,
      raf = 0,
      last = -100,
      elapsed = 0;
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(draw);
    });
    observer.observe(node);
    function draw(ms: number) {
      raf = requestAnimationFrame(draw);
      if (
        ms - last < 30 &&
        Math.abs(progress.current - prev) < 0.0001 &&
        !hovering
      )
        return;
      prev = progress.current;
      elapsed += Math.min(ms - last, 60) / 1000;
      last = ms;
      pointer.lerp(target, 0.13);
      const v = Math.min(3, progress.current);
      const night = T.MathUtils.smoothstep(progress.current, 3, 4);
      const nearest = Math.round(v),
        distance = Math.abs(v - nearest);
      const cityView = Math.sin((Math.PI * v) / 2) ** 2;
      const yaw =
        0.32 +
        0.19 * pointer.x -
        0.14 * cityView +
        0.11 * (v - nearest) * Math.cos(distance * Math.PI);
      const pitch = 0.46 + 0.09 * pointer.y - 0.17 * cityView;
      camera.position.set(
        Math.sin(yaw) * 12,
        Math.tan(pitch) * 12,
        Math.cos(yaw) * 12,
      );
      camera.lookAt(0, 0, 0);
      camera.position.y += 0.23;
      glow.position.x = -2 + pointer.x * 1.8;
      fill.intensity = 1.42 + pointer.y * 0.48 - night;
      sky.intensity = 1.72 - night * 1.24;
      rim.intensity = 2.4 - night * 1.9;
      chapters.forEach(({ root, frames }, i) => {
        const phase = v - i;
        const amount = T.MathUtils.smoothstep(Math.abs(phase), 0.24, 0.57);
        root.visible = amount < 1;
        if (!root.visible) return;
        root.position.y = -amount * 2.3;
        root.scale.setScalar(1 - amount * 0.84);
        root.rotation.y = -phase * amount;
        for (const update of frames)
          update(elapsed, i === 3 ? phase + night : phase, pointer.x);
      });
      assemble(v);
      renderer.render(scene, camera);
      const label = hint.current!;
      label.hidden = true;
      if (hovering && Math.abs(v - 2) < 0.25) {
        raycaster.setFromCamera(target, camera);
        const hit = raycaster.intersectObjects(pins, true)[0];
        if (hit) {
          label.textContent = hit.object.parent!.userData.label;
          label.style.left = (target.x + 1) * 50 + "%";
          label.style.top = (1 - target.y) * 50 + "%";
          label.hidden = false;
        }
      }
    }
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerdown", move);
      node.removeEventListener("pointerleave", reset);
      node.removeEventListener("webglcontextlost", fail);
      const resources = new Set<{ dispose: () => void }>();
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.Sprite) {
          resources.add(o.geometry);
          resources.add(o.material);
          if (o.material.map) resources.add(o.material.map);
          if (o instanceof T.InstancedMesh) resources.add(o);
        }
      });
      resources.forEach((r) => r.dispose());
      renderer.dispose();
    };
  }, [progress, onFail]);
  return (
    <>
      <canvas ref={ref} aria-hidden="true" />
      <span className="mapHint" ref={hint} hidden />
    </>
  );
}
