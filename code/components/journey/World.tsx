import { useEffect, useRef, type RefObject } from "react";
import { home, map, pins, water, dissolve } from "./Atmosphere";
import { traffic } from "./Traffic";
const names = ["RV storage", "Lakeside stop", "Caravan park"];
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
    const node = ref.current!,
      label = hint.current!;
    const ctx = node.getContext("2d");
    if (!ctx) {
      onFail(true);
      return;
    }
    const c = ctx;
    let stopped = false,
      raf = 0,
      elapsed = 0,
      last = -100,
      prev = -1,
      view = -1;
    const images = ["view-0", "track", "view-2", "view-3"].map((name) => {
      const img = new Image();
      img.src = "/journey/" + name + ".webp";
      return img;
    });
    const buffer = document.createElement("canvas");
    buffer.width = node.width;
    buffer.height = node.height;
    const layer = buffer.getContext("2d");
    if (!layer) {
      onFail(true);
      return;
    }
    const paint = layer;
    paint.scale(2, 2);
    function compose(i: number, alpha: number) {
      const img = images[i];
      if (!img.complete || !img.naturalWidth) return;
      paint.drawImage(img, 0, 0, 768, 512);
      if (i === 0) home(paint, elapsed);
      if (i === 1) traffic(paint, img, elapsed);
      if (i === 2) map(paint, elapsed);
      if (i === 3) water(paint, elapsed);
      c.globalAlpha = alpha;
      c.drawImage(buffer, 0, 0);
      c.globalAlpha = 1;
    }
    function draw(now: number) {
      if (stopped) return;
      raf = requestAnimationFrame(draw);
      const v = Math.min(progress.current, 3);
      if (now - last < 40 && v === prev) return;
      prev = v;
      elapsed += Math.min(now - last, 70) / 1000;
      last = now;
      const i = Math.floor(v);
      const u = Math.min(1, Math.max(0, (v - i - 0.29) / 0.42));
      const mix = u * u * (3 - 2 * u);
      if (view !== Math.round(v)) {
        label.hidden = true;
        view = Math.round(v);
      }
      if (mix < 1) compose(i, 1);
      if (mix > 0) compose(i + 1, mix);
      c.save();
      c.scale(2, 2);
      dissolve(c, i, mix);
      if (v === 3) {
        c.fillStyle = "rgba(7,16,32," + (progress.current - 3) * 0.45 + ")";
        c.fillRect(0, 0, 768, 512);
      }
      c.restore();
    }
    function reset() {
      label.hidden = true;
    }
    function inspect(e: PointerEvent) {
      if (Math.abs(progress.current - 2) > 0.3) return reset();
      const rect = node.getBoundingClientRect();
      const x = ((e.clientX - rect.left) * 768) / rect.width,
        y = ((e.clientY - rect.top) * 512) / rect.height;
      const i = pins.findIndex(([px, py]) => Math.hypot(px - x, py - y) < 24);
      if (i < 0) return reset();
      label.textContent = names[i];
      label.hidden = false;
      label.style.left = (pins[i][0] / 768) * 100 + "%";
      label.style.top = (pins[i][1] / 512) * 100 + "%";
    }
    node.addEventListener("pointermove", inspect);
    node.addEventListener("pointerdown", inspect);
    node.addEventListener("pointerleave", reset);
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(draw);
    });
    Promise.all(images.map((img) => img.decode()))
      .then(() => {
        if (!stopped) observer.observe(node);
      })
      .catch(() => {
        if (!stopped) onFail(true);
      });
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      node.removeEventListener("pointermove", inspect);
      node.removeEventListener("pointerdown", inspect);
      node.removeEventListener("pointerleave", reset);
    };
  }, [progress, onFail]);
  return (
    <>
      <canvas ref={ref} width={1536} height={1024} aria-hidden="true" />
      <span className="mapHint" ref={hint} hidden />
    </>
  );
}
