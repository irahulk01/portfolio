"use client";
import {
  useCallback,
  useSyncExternalStore,
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Stage = dynamic(() => import("./Stage"), { ssr: false });
const Settings = createContext({
  paused: false,
  reduced: false,
  enabled: false,
  toggle: () => {},
});
export const useDepth = () => useContext(Settings);

const preference = "(prefers-reduced-motion: reduce)";
function subscribe(listener: () => void) {
  const media = window.matchMedia(preference);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}
export function DepthProvider({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(preference).matches,
    () => false,
  );
  const enabled = !paused && !reduced;
  useEffect(() => {
    if (!enabled) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      for (const el of document.querySelectorAll(
        ".preview, #about img, .timeline ol li, .detail .paper img, .closing",
      )) {
        const small = el.matches("li");
        gsap.from(el, {
          transformPerspective: 1100,
          rotationX: small ? -8 : 10,
          rotationY: el.matches("#about img") ? 12 : 0,
          y: small ? 24 : 48,
          scale: small ? 0.98 : 0.93,
          transformOrigin: "50% 65%",
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: small ? "top 76%" : "top 49%",
            scrub: true,
          },
        });
      }
    });
    return () => ctx.revert();
  }, [path, enabled]);
  return (
    <Settings.Provider
      value={{ paused, reduced, enabled, toggle: () => setPaused((v) => !v) }}
    >
      <div className={enabled ? "motionOn" : "motionOff"}>{children}</div>
    </Settings.Provider>
  );
}

export function Exhibit({ kind = "showcase" }: { kind?: string }) {
  return useDepth().enabled ? <VisibleExhibit kind={kind} /> : null;
}
function VisibleExhibit({ kind }: { kind: string }) {
  const host = useRef<HTMLDivElement>(null);
  const visible = useInView(host, { margin: "200px 0px" });

  const [failed, setFailed] = useState(false);
  const fail = useCallback(() => setFailed(true), []);
  if (failed) return null;
  return (
    <div className={"exhibit " + kind} aria-hidden="true" ref={host}>
      {visible && <Stage kind={kind} onFailure={fail} />}
    </div>
  );
}
