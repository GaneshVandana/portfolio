"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import {
  Braces,
  Database,
  Server,
  Cloud,
  CreditCard,
  CodeXml,
  HardDrive,
  Layers,
  Globe,
  Webhook,
  Radio,
  Gauge,
  CheckCircle2,
} from "lucide-react";
import {
  siPython,
  siFastapi,
  siPostgresql,
  siMysql,
  siRedis,
  siAmazonwebservices,
  siAmazonecs,
  siAmazons3,
  siSqlalchemy,
  siPytest,
  siPolars,
  siDocker,
  siSelenium,
  siAppium,
  siNextdotjs,
  siJavascript,
  siHtml5,
  siCss3,
} from "simple-icons";
import { responsibilities, skills } from "@/data/portfolio";

const logos: Record<string, { path: string }> = {
  Python: siPython,
  FastAPI: siFastapi,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Redis: siRedis,
  Docker: siDocker,
  "AWS ECS": siAmazonecs,
  "AWS S3 & KMS": siAmazons3,
  "AWS Secrets Manager": siAmazonwebservices,
  SQLAlchemy: siSqlalchemy,
  Polars: siPolars,
  Pytest: siPytest,
  Selenium: siSelenium,
  Appium: siAppium,
  "Next.js": siNextdotjs,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss3,
};

const diagrams = [
  {
    nodes: [
      [50, 80, Globe],
      [160, 80, Server],
      [270, 80, Database],
    ],
    paths: ["M70 80H140", "M180 80H250"],
  },
  {
    nodes: [
      [46, 80, CodeXml],
      [160, 80, Braces],
      [274, 40, Cloud],
      [274, 120, CreditCard],
    ],
    paths: ["M66 80H140", "M180 80H200L240 40H254", "M180 80H200L240 120H254"],
  },
  {
    nodes: [
      [46, 80, Server],
      [160, 40, Database],
      [160, 120, Layers],
      [274, 80, HardDrive],
    ],
    paths: [
      "M66 80H82L122 40H140",
      "M66 80H82L122 120H140",
      "M180 40H198L238 80H254",
      "M180 120H198L238 80H254",
    ],
  },
] satisfies { nodes: [number, number, typeof Globe][]; paths: string[] }[];

function Diagram({ index }: { index: number }) {
  const { nodes, paths } = diagrams[index];
  return (
    <svg className="diagram" viewBox="0 0 320 160" aria-hidden>
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#79603c" strokeWidth="1.5" />
          <path
            className="packet"
            d={d}
            pathLength="100"
            style={{
              animationDelay:
                (index === 2 ? Math.floor(i / 2) : Math.min(i, 1)) * 0.95 + "s",
            }}
          />
        </g>
      ))}
      {nodes.map(([x, y, Icon], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect
            x="-21"
            y="-18"
            width="42"
            height="42"
            rx="9"
            fill="#070807"
            stroke="#49483f"
          />
          <rect
            x="-21"
            y="-21"
            width="42"
            height="42"
            rx="9"
            fill="#242522"
            stroke="#766142"
          />
          <Icon
            x="-11"
            y="-11"
            width="22"
            height="22"
            color="#ffb849"
            strokeWidth="1.6"
          />
        </g>
      ))}
    </svg>
  );
}

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { amount: 0.12 });
  return (
    <section ref={ref} id="experience" className={active ? "in-view" : ""}>
      <h2>Experience</h2>
      <div className="position">
        <h3>Software Developer</h3>
        <strong>Syneros Technologies Pvt Ltd</strong>
        <small>June 2025 – Present</small>
      </div>
      <div className="roles">
        {responsibilities.map((item, index) => (
          <div className="role" key={item.title}>
            <Diagram index={index} />
            <div className="role-copy">
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="tools">
                {item.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const symbols: Record<string, typeof Globe> = {
  Webhooks: Webhook,
  "Payment Gateways": CreditCard,
  MQTT: Radio,
  "Unit Testing": CheckCircle2,
  "Load Testing": Gauge,
};
function SkillIcon({ name }: { name: string }) {
  const Icon = symbols[name] ?? Braces;
  return <Icon aria-hidden />;
}
export function Skills() {
  const ref = useRef<HTMLUListElement>(null);
  const active = useInView(ref, { once: true, amount: 0.12 });
  return (
    <section id="skills">
      <h2>
        Technical <em>skills</em>
      </h2>
      <ul ref={ref} className={active ? "keybed in-view" : "keybed"}>
        {skills.map((name, i) => (
          <li key={name} style={{ animationDelay: (i % 6) * 50 + "ms" }}>
            <div className="keytop">
              {logos[name] ? (
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path fill="currentColor" d={logos[name].path} />
                </svg>
              ) : (
                <SkillIcon name={name} />
              )}
              {name}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
