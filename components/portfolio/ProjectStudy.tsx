import {
  Check,
  CircleCheck,
  Cloud,
  CreditCard,
  Database,
  Fingerprint,
  Globe,
  Layers,
  ListChecks,
  Monitor,
  Radio,
  Route,
  Server,
  Workflow,
  QrCode,
  Ticket,
  Webhook,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import type { Project } from "@/data/portfolio";
const icons: Record<string, (typeof Monitor)[]> = {
  // temple: [Monitor, ListChecks, Fingerprint, CreditCard, BarChart3],
  payment_sdk: [Server, Fingerprint, CreditCard, Webhook, Workflow],
  metro_recon: [ListChecks, Cloud, Layers, Database, BarChart3],
  dtvm: [Monitor, QrCode, RefreshCw, Radio, Ticket],
  tsavaari: [CreditCard, CircleCheck, Globe, Webhook, Database],
};
function Architecture({ project }: { project: Project }) {
  const id = project.id;
  const points = project.architecture.map((_, i) => [
    i % 2 ? 316 : 164,
    60 + i * 80,
  ]);
  const route = points.map(([x, y]) => x + "," + y).join(" ");
  return (
    <div className="blueprint">
      <div className="map-bar">
        <h4>
          <Route size={16} />
          Workflow
        </h4>
      </div>
      <svg
        viewBox="0 0 480 436"
        role="img"
        aria-label={project.architecture.join(" → ")}
      >
        <defs>
          <pattern
            id={id + "-grid"}
            width="76"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 20 38 0 76 20 38 40Z" stroke="#ffffff12" fill="none" />
          </pattern>
          <linearGradient id={id + "-face"} x2="0.3" y2="1">
            <stop stopColor="#53554c" />
            <stop offset="1" stopColor="#191a18" />
          </linearGradient>
        </defs>
        <rect width="480" height="436" fill={`url(#${id}-grid)`} />
        <g fill="none" strokeLinejoin="round">
          <polyline points={route} stroke="#070805" strokeWidth="9" />
          <polyline points={route} stroke="#ac7931" strokeWidth="2" />
          <polyline
            points={route}
            className="pulse-route"
            pathLength="100"
            stroke="#ffcc65"
            strokeWidth="4"
          />
        </g>
        {project.architecture.map((name, i) => {
          const Icon = icons[id]?.[i] ?? Server;
          const side = i % 2 ? -1 : 1;
          return (
            <g key={name} transform={`translate(${points[i].join(" ")})`}>
              <path d={`M${side * 56} 0h${side * 25}`} stroke="#b78840" />
              <circle cx={side * 81} r="2" fill="#ffae35" />
              <text
                x={side * 92}
                y="5"
                fill="#f3f2e9"
                fontSize="17"
                fontWeight="650"
                textAnchor={side > 0 ? "start" : "end"}
              >
                {name}
              </text>
              <g className="module" style={{ animationDelay: i * 1.15 + "s" }}>
                <path
                  d="M-49 0H49V14L0 40 -49 14Z"
                  fill="#10110e"
                  stroke="#666356"
                />
                <path
                  d="M-49 6 0 32 49 6"
                  fill="none"
                  stroke="#ffae35"
                  strokeWidth="2"
                />
                <path
                  d="M-49 0 0 -26 49 0 0 26Z"
                  fill={`url(#${id}-face)`}
                  stroke="#b2ad99"
                />
                <Icon
                  x="-12"
                  y="-13"
                  width="24"
                  height="24"
                  color="#ffbf57"
                  strokeWidth={1.8}
                />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default function ProjectStudy({ project: p }: { project: Project }) {
  return (
    <article className="study">
      <div className="study-copy">
        <small>{p.dates}</small>
        <h3>{p.role}</h3>
        <p>{p.description}</p>

        <h4>Implementation</h4>
        <ul>
          {p.features.map((f) => (
            <li key={f}>
              <Check size={16} />
              {f}
            </li>
          ))}
        </ul>
        <div className="tools">
          {p.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
      <Architecture project={p} />
    </article>
  );
}
