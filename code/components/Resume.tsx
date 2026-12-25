"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { useDepth } from "./Depth";
import { motion, useScroll } from "motion/react";
import {
  education,
  experience,
  profile,
  linkedin,
  email,
  dateLabel,
  github,
} from "../app/data";
import Journey from "./journey/Journey";
import Bridge from "./Bridge";
import "./resume.scss";

function SymbolMark({ school = false }: { school?: boolean }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {school ? (
        <path d="M1 9 12 4l11 5-11 5L1 9Zm4 2v6q7 5 14 0v-6m3-1v7" />
      ) : (
        <path d="M3 7h18q1 0 1 1v11q0 1-1 1H3q-1 0-1-1V8q0-1 1-1Zm5 0V4h8v3M2 11q10 6 20 0m-10 2v4" />
      )}
    </svg>
  );
}
function Timeline({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 85%", "end 68%"],
  });
  const reduced = !useDepth().enabled;
  return (
    <div className="timeline">
      <h3>
        <SymbolMark school={title === "Education"} />
        {title}
      </h3>
      <div className="timelineBody">
        <motion.div
          aria-hidden="true"
          className="trace"
          style={{ scaleY: reduced ? 1 : scrollYProgress }}
        />
        <ol ref={track}>{children}</ol>
      </div>
    </div>
  );
}
export default function Resume({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section
      id="experience"
      className={"resume " + (standalone ? "standalone" : "embedded")}
    >
      <div className="resumeHead">
        <div className="resumeText">
          <div className="kicker">
            {standalone ? profile.headline : "Education & experience"}
          </div>
          <Title>
            {standalone ? profile.name : "My journey"}
            <em>.</em>
          </Title>
          {standalone ? (
            <>
              <p>
                {profile.location} · <a href={"mailto:" + email}>{email}</a>
              </p>
              <div className="resumeActions">
                <button onClick={() => window.print()}>
                  Print / Save PDF <span>↓</span>
                </button>
                <a href={linkedin.url}>LinkedIn ↗</a>
                <a href={github.url}>GitHub ↗</a>
              </div>
            </>
          ) : (
            <Link href="/resume/" className="resumeLink">
              View full résumé ↗
            </Link>
          )}
        </div>
        <Bridge />
      </div>
      {!standalone && <Journey />}
      <div className="timelines">
        <Timeline title="Education">
          {education.map((e) => (
            <li key={e.end}>
              <small>
                {e.start
                  ? dateLabel(e.start) + " — " + dateLabel(e.end)
                  : e.end}
              </small>
              <h4>{e.degree}</h4>
              <p>{e.school}</p>
              <p className="school">{e.university}</p>
            </li>
          ))}
        </Timeline>
        <Timeline title="Experience">
          {experience.map((job) => (
            <li className="job" key={job.company}>
              <small>
                {dateLabel(job.start)} — {dateLabel(job.end)}
              </small>
              <div className="jobContent">
                <Image src={job.logo} width={55} height={55} alt="" />
                <div>
                  <h4>{job.company}</h4>
                  <p>
                    {job.role}
                    {job.chapter && <> · {job.chapter.place}</>}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </Timeline>
      </div>
      <div className="training">
        <div>
          <h3>Courses</h3>
          {linkedin.certifications.map((course) => (
            <p key={course.name}>
              {course.name}{" "}
              <small>
                {course.issuer} · {course.issued.slice(0, 4)}
              </small>
            </p>
          ))}
        </div>
        {standalone && (
          <div>
            <h3>Technical skills</h3>
            <p>{profile.skills.join(" · ")}</p>
          </div>
        )}
      </div>
    </section>
  );
}
