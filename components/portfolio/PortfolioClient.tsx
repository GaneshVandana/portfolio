"use client";

import ProjectStudy from "./ProjectStudy";
import dynamic from "next/dynamic";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Plus,
  Menu,
  X,
  Copy,
  Check,
} from "lucide-react";

import { useEffect, useState } from "react";
import { Experience, Skills } from "./Engineering";
import { contact, projects } from "@/data/portfolio";

const Sculpture = dynamic(() => import("../3d/Sculpture"), { ssr: false });

function sanitizeField(
  raw: FormDataEntryValue | null,
  maxLength: number,
  allowNewlines = false,
): string {
  if (typeof raw !== "string") return "";
  const cleaned = allowNewlines
    ? raw.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    : raw.replace(/[\u0000-\u001F\u007F]/g, " ");
  return cleaned.trim().slice(0, maxLength);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);
  return (
    <header>
      <a
        aria-label="Venkata Sai Ganesh Vandana home"
        className="brand"
        href="#home"
        onClick={() => setOpen(false)}
      >
        <svg viewBox="160 320 700 400" aria-hidden>
          <path d="M305 355L575 355L520 430L385 430L318 520L385 610H520L550 570H435L485 501H711L578 685H305L182 520Z M635 355H835L780 430H580Z" />
        </svg>
        Ganesh
      </a>
      <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
        <a href="#projects">Work</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
      </nav>
      <a className="pill" href="#contact" onClick={() => setOpen(false)}>
        Let’s talk <ArrowUpRight />
      </a>
      <button
        type="button"
        className="menu"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  const [playing, setPlay] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlay(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <section className="hero">
      <div className="intro">
        <div className="status">Backend developer</div>
        <h1>
          Ganesh<em aria-hidden>_</em>
        </h1>
        <p>
          <strong>Venkata Sai Ganesh Vandana</strong> — Python and FastAPI
          backend developer engineering multi-tenant payment systems,
          reconciliation pipelines, and ticketing kiosks.
        </p>
        <div className="actions">
          <a className="pill primary" href="#projects">
            Selected work <ArrowDown />
          </a>
          <a
            className="plain"
            href={"mailto:" + contact.email + "?subject=Resume%20request"}
          >
            Request résumé <ArrowUpRight />
          </a>
        </div>
      </div>
      <figure>
        <Sculpture playing={playing} />
      </figure>
    </section>
  );
}

function Work() {
  return (
    <section id="projects">
      <div className="title">
        <h2>
          Selected <em>work</em>
        </h2>
      </div>
      {projects.map((p, i) => (
        <details key={p.id}>
          <summary>
            <small>0{i + 1}</small>
            <b>{p.name}</b>
            <span>{p.dates}</span>
            <Plus />
          </summary>
          <ProjectStudy project={p} />
        </details>
      ))}
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [formNotice, setFormNotice] = useState<string | null>(null);
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="split">
          <div>
            <h2>
              Let’s <em>talk.</em>
            </h2>
            <div className="actions">
              <a href={"mailto:" + contact.email}>{contact.email}</a>
              <button
                type="button"
                aria-label="Copy email"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(contact.email);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  } catch {
                    window.prompt("Copy email", contact.email);
                  }
                }}
              >
                {copied ? <Check /> : <Copy />}
              </button>
            </div>
            <div className="actions">
              <a
                href={contact.github}
                target="_blank"
                rel="me noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="me noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const name = sanitizeField(data.get("name"), 100);
              const email = sanitizeField(data.get("email"), 254);
              const message = sanitizeField(data.get("message"), 1200, true);

              if (!name || !EMAIL_PATTERN.test(email) || !message) {
                setFormNotice("Please enter a valid name, email, and message.");
                return;
              }

              setFormNotice("Opening your email client...");
              const body = `${message}\n\n${name} · ${email}`;
              window.location.href =
                `mailto:${contact.email}?subject=Portfolio%20inquiry&body=` +
                encodeURIComponent(body);
            }}
          >
            <input
              required
              name="name"
              autoComplete="name"
              maxLength={100}
              aria-label="Name"
              placeholder="Your name"
            />
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              aria-label="Email"
              placeholder="Email address"
            />
            <textarea
              required
              name="message"
              maxLength={1200}
              aria-label="Message"
              placeholder="Tell me about your project"
            />
            <button type="submit" className="pill">
              Open email draft <ArrowUpRight />
            </button>
            {formNotice && (
              <p className="form-status" role="status" aria-live="polite">
                {formNotice}
              </p>
            )}
          </form>
        </div>
        <div className="footer-bar">
          <a className="plain" href="#home">
            Back to top <ArrowUp />
          </a>
          <small>© 2026 Venkata Sai Ganesh Vandana</small>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioClient() {
  return (
    <div id="home">
      <main className="wrap">
        <Header />
        <Hero />
        <Work />
        <section id="about" className="split">
          <h2>
            About <em>me</em>
          </h2>
          <div>
            <h3>Venkata Sai Ganesh Vandana</h3>
            <p>
              Also known as <strong>Vandana Venkata Sai Ganesh</strong> (
              <strong>Ganesh Vandana</strong> /{" "}
              <strong>Vandana Ganesh</strong>), I have over a year and a half
              of experience designing and operating production Python and
              FastAPI backends across PostgreSQL, MySQL, and Redis. My work
              spans multi-tenant payment gateways, webhook recovery,
              high-throughput reconciliation pipelines, AFC failover, security
              hardening, and real-time kiosk telemetry, alongside Next.js admin
              dashboards and automated testing with Pytest, Selenium, and
              Appium.
            </p>
          </div>
        </section>
        <Experience />
        <Skills />
        <section id="education" className="split">
          <h2>Education</h2>
          <div>
            <small>Jan 2020 – May 2024</small>
            <h3>GMR Institute of Technology</h3>
            <p>
              Bachelor of Technology in Electrical and Electronics Engineering
            </p>
            <strong>CGPA 8.46</strong>
          </div>
        </section>
      </main>
      <Contact />
    </div>
  );
}
