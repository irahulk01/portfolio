"use client";
import { useState, useEffect } from "react";
import { Exhibit } from "./Depth";
import Link from "next/link";
import { linkedin, github, email, profile } from "../app/data";
export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  return (
    <header className={open ? "open" : ""}>
      <Link
        className="logo"
        href="/"
        aria-label="Rahul Kumar home"
        onClick={() => setOpen(false)}
      >
        RK<span>.</span>
      </Link>
      <nav id="nav" onClick={() => setOpen(false)}>
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#experience">Journey</Link>
        <Link href="/resume/">Résumé</Link>
        <a className="talk" href="#contact">
          Let’s talk <span>↗</span>
        </a>
      </nav>
      <button
        className="menu"
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"} <span>{open ? "×" : "+"}</span>
      </button>
    </header>
  );
}
export function Footer() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:" + email;
    }
  }
  return (
    <footer id="contact">
      <Exhibit kind="signal" />
      <div className="kicker">Contact</div>
      <a className="closing" href={"mailto:" + email}>
        Let’s talk <span>↗</span>
      </a>
      <div className="address">
        <a href={"mailto:" + email}>{email}</a>
        <button onClick={copy}>{copied ? "Copied ✓" : "Copy email"}</button>
      </div>
      <div className="footlinks">
        <small>
          © {new Date().getFullYear()} {profile.name}
        </small>
        <a href={linkedin.url}>LinkedIn ↗</a>
        <a href={github.url}>GitHub ↗</a>
        <Link href="/resume/">Résumé ↗</Link>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
