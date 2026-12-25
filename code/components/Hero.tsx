"use client";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useDepth } from "./Depth";
import { motion } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, projects, github, linkedin } from "../app/data";
const Skyline = dynamic(() => import("./Skyline"), { ssr: false });
export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState("");
  const { reduced, paused, enabled, toggle } = useDepth();
  useEffect(() => {
    const update = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!enabled || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ anchors: true, lerp: 0.11 });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    lenis.on("scroll", ScrollTrigger.update);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      tl.to(".intro, .heroBottom", { opacity: 0, y: -55, duration: 0.32 }, 0)
        .to(
          ".nameGlyph",
          {
            yPercent: -36,
            rotationX: 55,
            stagger: { amount: 0.14, from: "end" },
            duration: 0.18,
            ease: "power2.in",
          },
          0,
        )
        .to(".photo", { opacity: 0, duration: 0.6 }, 0)
        .fromTo(".scene", { opacity: 0 }, { opacity: 1, duration: 0.32 }, 0.12)
        .fromTo(
          ".feature",
          { autoAlpha: 0, y: 26 },
          { autoAlpha: 1, y: 0, duration: 0.22 },
          0.78,
        );
    }, root);
    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [enabled]);
  const [first, last] = profile.name.split(" ");
  return (
    <div ref={root} className={"track " + (enabled ? "" : "still")}>
      <div className="hero">
        <div className="photo" />
        {enabled && (
          <div className="scene">
            <Skyline />
          </div>
        )}
        <motion.div className="intro" initial={false} animate={{ opacity: 1 }}>
          <div className="location">
            <i />
            {profile.location.split(",")[0]}, India &nbsp; / &nbsp; {clock} IST
          </div>
          <h1 aria-label={profile.name}>
            {[first, last].map((word, row) => (
              <span className="nameLine" key={row} aria-hidden="true">
                {Array.from(row ? word + "." : word).map((letter, index) => (
                  <span
                    className="nameGlyph"
                    key={index}
                    style={
                      { "--order": index + row * first.length } as CSSProperties
                    }
                  >
                    <span className="faceLetter">{letter}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="roleTitle">
            <span className="pulseBars" aria-hidden="true">
              {[35, 69, 100, 55, 83, 42].map((height, i) => (
                <i
                  key={i}
                  style={{
                    height: height + "%",
                    animationDelay: -i * 0.23 + "s",
                  }}
                />
              ))}
            </span>
            <span className="roleText">{profile.headline}</span>
          </p>
        </motion.div>
        <div className="heroBottom">
          <motion.a
            className="workLink"
            href="#work"
            whileHover={enabled ? { y: 4 } : undefined}
          >
            <b>↓</b> Explore work
          </motion.a>
          <div className="social">
            <a href={github.url}>GitHub ↗</a>
            <a href={linkedin.url}>LinkedIn ↗</a>
          </div>
        </div>
        {enabled && (
          <div className="feature">
            <div className="kicker">Featured project</div>
            <Link href={projects[0].url}>{projects[0].name} ↗</Link>
            <p>{projects[0].summary}</p>
          </div>
        )}
        {!reduced && (
          <button
            className="pause"
            onClick={toggle}
            aria-label={paused ? "Enable motion" : "Disable motion"}
            title={paused ? "Enable motion" : "Disable motion"}
          >
            {paused ? (
              "▶"
            ) : (
              <>
                <i />
                <i />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
