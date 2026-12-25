"use client";
import { useEffect, useRef } from "react";
import * as T from "three";
import { projects } from "../app/data";
import { model } from "./models";

export default function Stage({
  kind,
  onFailure,
}: {
  kind: string;
  onFailure: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!;
    const host = node.parentElement!;
    const cards =
      kind === "showcase"
        ? Array.from(
            host.parentElement!.querySelectorAll<HTMLElement>(".project"),
          )
        : [];
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({
        canvas: node,
        antialias: true,
        alpha: true,
      });
    } catch {
      onFailure();
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(38, 1, 0.1, 50);
    const keys = cards.length ? projects.map((p) => p.slug) : [kind];
    const models = keys.map((key) => {
      const group = model(key);
      scene.add(group);
      const parts = group.children.map((mesh) => ({
        mesh,
        home: mesh.position.clone(),
        orientation: mesh.quaternion.clone(),
      }));
      return { group, parts, key };
    });
    scene.add(new T.HemisphereLight(0xddeeff, 0x5c639b, 1.6));
    function lamp(
      color: number,
      intensity: number,
      x: number,
      y: number,
      z: number,
    ) {
      const l = new T.DirectionalLight(color, intensity);
      l.position.set(x, y, z);
      scene.add(l);
    }
    lamp(0xffffff, 2.5, -3, 5, 4);
    lamp(0xff782f, 4, 4, 2, -3);
    lamp(0x6badff, 3, -4, 1, -2);
    // A dial stays in place while the objects disassemble.
    const dial = new T.Group();
    const ticks = [];
    for (let i = 0; i < 120; i++) {
      const a = (i * Math.PI) / 60;
      for (const r of [i % 10 ? 2.21 : 2.12, 2.24])
        ticks.push(r * Math.sin(a), r * Math.cos(a), -0.6);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(ticks, 3));
    dial.add(
      new T.LineSegments(
        geo,
        new T.LineBasicMaterial({
          color: 0x849dc4,
          transparent: true,
          opacity: 0.55,
        }),
      ),
    );
    scene.add(dial);
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      frame = 0;
    const start = performance.now();
    function draw(now: number) {
      frame = 0;
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      const bounds = host.getBoundingClientRect();
      const entrance = 1 - T.MathUtils.smoothstep(now - start, 0, 850);
      const scroll = T.MathUtils.clamp(
        (innerHeight * 0.53 - bounds.top - bounds.height / 2) / innerHeight,
        -1,
        1,
      );
      let progress = 0;
      if (cards.length) {
        const center =
          innerWidth <= 760
            ? (innerHeight + bounds.bottom) * 0.5
            : innerHeight * 0.5;
        const positions = cards.map((card) => {
          const rect = card.getBoundingClientRect();
          return rect.top + rect.height * 0.5;
        });
        for (let i = 1; i < positions.length; i++) {
          progress += T.MathUtils.smoothstep(
            (center - positions[i - 1]) / (positions[i] - positions[i - 1]),
            0.19,
            0.81,
          );
        }
      }
      dial.rotation.z = progress * 0.52 + scroll * 0.8 + x * 0.12;
      models.forEach(({ group, parts, key }, i) => {
        const delta = i - progress;
        group.visible = Math.abs(delta) < 0.67;
        if (!group.visible) return;
        const split = Math.max(
          entrance,
          T.MathUtils.smoothstep(Math.abs(delta), 0.01, 0.67),
        );
        group.scale.setScalar(1 - split * 0.88);
        group.rotation.set(
          (key === "storage-discovery" ? 0.42 : 0.16) +
            y * 0.32 +
            scroll * 0.35,
          -0.32 +
            x * 0.72 +
            delta * 2.25 +
            scroll * (key === "signal" ? 2.5 : 0.85) +
            entrance * 1.4,
          -0.055 + delta * 0.48,
        );
        parts.forEach(({ mesh, home, orientation }, j) => {
          const angle = j * 2.4;
          const scatter = split * (3 + (j % 5));
          mesh.position.copy(home);
          mesh.position.x += Math.cos(angle) * scatter;
          mesh.position.y += Math.sin(angle) * scatter;
          mesh.position.z -= scatter;
          mesh.quaternion.copy(orientation);
          if (split) mesh.rotateX((angle % 4) * split);
        });
      });
      renderer.render(scene, camera);
      if (entrance > 0 || Math.abs(x - tx) + Math.abs(y - ty) > 0.001)
        request();
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      request();
    }
    const resize = new ResizeObserver(() => {
      const w = host.clientWidth,
        h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = 7.1 / Math.min(1, camera.aspect);
      camera.updateProjectionMatrix();
      request();
    });
    resize.observe(host);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("pointermove", move);
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh || obj instanceof T.LineSegments) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [kind, onFailure]);
  return <canvas ref={canvas} />;
}
