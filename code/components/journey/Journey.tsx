"use client";
import { useRef, useState, useEffect } from "react";
import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { dateLabel, experience } from "../../app/data";
import { useDepth } from "../Depth";
import "./journey.scss";
const World = dynamic(() => import("./World"), { ssr: false });
const chapters = experience
  .flatMap((job) => (job.chapter ? [{ ...job, ...job.chapter }] : []))
  .reverse();

export default function Journey() {
  const { enabled } = useDepth();
  const rail = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { margin: "180px 0px" });
  const progress = useRef(0);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const items = Array.from(rail.current!.querySelectorAll("article"));
    function locate() {
      const mobile = innerWidth <= 850;
      const center = mobile
        ? (innerHeight + stage.current!.getBoundingClientRect().height) * 0.5
        : innerHeight * 0.5;
      const mid = items.map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height * 0.5;
      });
      let value = 0;
      for (let i = 1; i < mid.length; i++)
        value += Math.min(
          1,
          Math.max(0, (center - mid[i - 1]) / (mid[i] - mid[i - 1])),
        );
      const end = Math.min(
        1,
        Math.max(0, (center - mid[mid.length - 1]) / (innerHeight * 0.38)),
      );
      progress.current = value + end;
      setActive(Math.round(value));
      stage.current!.style.setProperty("--journey", (value / 3) * 100 + "%");
    }
    const observer = new ResizeObserver(locate);
    observer.observe(rail.current!);
    observer.observe(stage.current!);
    locate();
    window.addEventListener("scroll", locate, { passive: true });
    window.addEventListener("resize", locate);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", locate);
      window.removeEventListener("resize", locate);
    };
  }, []);
  return (
    <div ref={rail} id="journey">
      <div ref={stage} className="storyStage">
        <div className="storyFrame">
          <div
            className="storyStill"
            style={{
              backgroundImage: "url(/journey/view-" + active + ".webp)",
            }}
          />
          {visible && enabled && !paused && !failed && (
            <World progress={progress} onFail={setFailed} />
          )}
        </div>
        <div className="storyCaption">
          <span>0{active + 1} / 04</span>
          {chapters[active].detail}
          {enabled && !failed && (
            <button
              type="button"
              className="storyPause"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play journey" : "Pause journey"}
            >
              {paused ? "▶" : "Ⅱ"}
            </button>
          )}
        </div>
        <div className="storyStops" role="group" aria-label="Journey chapters">
          {chapters.map((c, i) => (
            <button
              key={c.start}
              aria-current={i === active ? "step" : undefined}
              onClick={() => {
                const item = rail.current!.querySelectorAll("article")[i];
                const extra =
                  innerWidth <= 850 ? stage.current!.offsetHeight : 0;
                window.scrollTo({
                  top:
                    window.scrollY +
                    item.getBoundingClientRect().top +
                    (item.offsetHeight - innerHeight - extra) / 2,
                  behavior: enabled && !paused ? "smooth" : "instant",
                });
              }}
            >
              <span>{c.stop}</span>
              <small>{c.start.slice(0, 4)}</small>
            </button>
          ))}
        </div>
      </div>
      <div>
        {chapters.map((c, i) => (
          <article key={c.start} id={"chapter-" + (i + 1)}>
            <div className="kicker">{c.place}</div>
            <h3>
              {c.title}
              <em>.</em>
            </h3>
            <strong>{c.company}</strong>
            <div>{c.role}</div>
            <small>
              {dateLabel(c.start)} — {dateLabel(c.end)}
            </small>
            <p>{c.story}</p>
            {i === 2 && (
              <Link href="/work/storage-discovery/">
                Explore the map project ↗
              </Link>
            )}
            {i === 3 && <a href="#contact">Let’s talk ↗</a>}
          </article>
        ))}
      </div>
    </div>
  );
}
