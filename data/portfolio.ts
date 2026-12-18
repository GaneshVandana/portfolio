export const skills = [
  "Python",
  "FastAPI",
  "REST APIs",
  "Webhooks",
  "Payment Gateways",
  "MQTT",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "SQLAlchemy",
  "Polars",
  "Docker",
  "AWS ECS",
  "AWS S3 & KMS",
  "AWS Secrets Manager",
  "Next.js",
  "JavaScript",
  "HTML",
  "CSS",
  "Pytest",
  "Selenium",
  "Appium",
  "Unit Testing",
  "Load Testing",
];

export const responsibilities = [
  {
    title: "Distributed APIs & Fleet Ops",
    summary:
      "Built and operated FastAPI microservices for TSavaari (1M+ users) and DTVM ticketing kiosks using read/write database pooling, Redis/Valkey caching, and async batch workers. Implemented EMQX MQTT fleet monitoring, remote kiosk locking, staged OTA update rollouts, WhatsApp ticket delivery, and a loyalty points engine.",
    technologies: ["Python", "FastAPI", "MQTT", "OTA", "Redis"],
  },
  {
    title: "Payments, Failover & Recon",
    summary:
      "Integrated PayU, Cashfree, and Paytm across mobile and kiosk flows with runtime gateway switching, Redis-locked PaymentManager idempotency, webhook recovery, and auto-refund workers. Built dual-ISP Metro AFC failover with health-based routing and automated Polars settlement reconciliation.",
    technologies: ["PayU", "Cashfree", "Paytm", "Polars", "Webhooks"],
  },
  {
    title: "Data Scale, Cloud & Security",
    summary:
      "Engineered a Redis-locked dual-table archival pipeline across 13 MySQL tables, PostgreSQL COPY bulk streaming, and daily revenue rollups. Deployed services on AWS ECS with S3, KMS, Secrets Manager, and CloudWatch alongside Next.js admin dashboards, per-session encryption, RBAC, and OpenTelemetry tracing.",
    technologies: ["AWS ECS", "S3 & KMS", "Secrets Manager", "Next.js", "PostgreSQL"],
  },
];

export const projects = [
  /*
  {
    id: "temple",
    name: "Temple Kiosk & Endowments Platform",
    dates: "Feb 2026 – May 2026",
    role: "Multi-tenant payments",
    description:
      "Built a single Paytm integration that uses separate merchant credentials for each temple.",
    features: [
      "Developed kiosk onboarding and service inventory modules for temple-specific operations.",
      "Built revenue tracking and reporting workflows that reduced manual effort by approximately 20%.",
    ],
    technologies: ["Paytm", "Multi-tenancy", "Revenue reporting"],
    architecture: [
      "Temple kiosk",
      "Temple services",
      "Merchant credentials",
      "Paytm",
      "Revenue reports",
    ],
  },
  */
  {
    id: "payment_sdk",
    name: "Payment SDK Backend",
    dates: "Oct 2026 – Present",
    role: "Multi-tenant payments & isolated credential vault",
    description:
      "Built a multi-tenant FastAPI payment backend supporting card and UPI QR ticket bookings across isolated PayU merchant accounts, enforced by Clean Architecture and PostgreSQL Row-Level Security.",
    features: [
      "Separated the platform into four independently permissioned processes (API, webhook ingest, async worker, and an mTLS signer vault holding AES-256-GCM envelope-encrypted PayU salts) with distinct PostgreSQL roles.",
      "Enforced payment-state correctness via a guarded state machine, server-side PayU verification as source of truth, Stripe-style idempotency keys with recovery points, and SKIP LOCKED inbox/outbox workers.",
      "Implemented an append-only double-entry ledger in integer paise with deferred balance triggers and a maker-checker refund approval workflow.",
      "Protected server and SDK surfaces with HMAC-SHA256 request signing, tenant-scoped rate limiting, OTP/JWT console sessions, and property-based Hypothesis tests.",
    ],
    technologies: [
      "Python 3.12",
      "FastAPI",
      "PostgreSQL RLS",
      "mTLS",
      "AES-256-GCM",
      "PayU",
    ],
    architecture: [
      "Booking API",
      "mTLS signer",
      "PayU gateway",
      "Webhook inbox",
      "Ledger & outbox",
    ],
  },
  {
    id: "metro_recon",
    name: "Metro Transaction Reconciliation Pipeline",
    dates: "Feb 2026 – May 2026",
    role: "High-throughput settlement & discrepancy engine",
    description:
      "Engineered an automated reconciliation service matching Metro QR and smart-card recharge records against vendor settlement reports (PhonePe, Paytm) to surface missing and amount-mismatched transactions.",
    features: [
      "Built a two-pass Polars matching engine with dynamic header auto-discovery and PostgreSQL COPY FROM STDIN bulk streaming, bypassing staging tables to reconcile 10M rows in ~6 minutes within ~3 GB RAM.",
      "Implemented idempotent ingestion using SHA-256 byte and transaction checksums, SSE-KMS encrypted S3 archival, and versioned runs preserving full SUPERSEDED audit history.",
      "Added advisory-locked batch orchestration, bounded background job dispatching with stale-run heartbeats, RBAC/JWT dashboard APIs, and async XLSX discrepancy exports.",
    ],
    technologies: [
      "Polars",
      "FastAPI",
      "PostgreSQL COPY",
      "AWS S3 KMS",
      "Alembic",
    ],
    architecture: [
      "Report upload",
      "S3 KMS archive",
      "Polars join",
      "Bulk DB COPY",
      "Audit dashboard",
    ],
  },
  {
    id: "dtvm",
    name: "Digital Ticket Vending Machine (DTVM)",
    dates: "Jul 2025 – Feb 2026",
    role: "Kiosk payments, fleet telemetry & AFC observability",
    description:
      "Built dual FastAPI microservices (kiosk-app and kiosk-admin) powering dynamic Cashfree and PhonePe UPI QR ticketing, automated reconciliation and refund workers, and remote fleet operations.",
    features: [
      "Implemented continuous background payment polling and independent auto-refund workers that cross-check Metro AFC and payment gateway states to resolve stuck or webhook-delayed orders.",
      "Built EMQX MQTT client synchronization, remote kiosk locking, RBAC audit trails, WhatsApp ticket delivery, and staged OTA release and deployment scheduling.",
      "Added dual-ISP AFC failover (Railtel/Airtel) with health-based endpoint deprioritization and kernel TCP_INFO plus Fargate tcpdump sidecar wire evidence capturing packet ACKs to S3.",
    ],
    technologies: [
      "FastAPI",
      "PostgreSQL",
      "Cashfree & PhonePe",
      "MQTT (EMQX)",
      "OTA",
      "TCP/PCAP",
    ],
    architecture: [
      "Ticket kiosk",
      "Cashfree / UPI",
      "Polling & refund",
      "EMQX & OTA",
      "AFC failover",
    ],
  },
  {
    id: "tsavaari",
    name: "TSavaari Mobile App & Admin Dashboard",
    dates: "Jun 2025 – Dec 2025",
    role: "High-scale transit APIs, payments & data archival",
    description:
      "Engineered FastAPI backend services for Hyderabad Metro's mobile app and admin dashboard supporting over one million users across QR ticketing, smart-card recharge, loyalty rewards, and analytics.",
    features: [
      "Implemented a Redis-locked PaymentManager orchestrating PayU, Cashfree, and Paytm gateways with runtime gateway switching, webhook recovery jobs, and automated refund and settlement schedulers.",
      "Built a dual-table archival pipeline with Redis distributed locks and FK-aware batched copy/delete across 13 high-volume tables, keeping hot tables lean at 90-day retention.",
      "Added automatic primary/backup Metro AFC host failover, per-session payload encryption middleware, IDOR-safe loyalty endpoints, and Redis-cached daily revenue rollups.",
    ],
    technologies: [
      "FastAPI",
      "MySQL",
      "Redis",
      "PayU & Cashfree",
      "OpenTelemetry",
      "Pytest",
    ],
    architecture: [
      "Order & payment",
      "Redis lock",
      "Gateway switch",
      "Webhook recovery",
      "Ticket & archive",
    ],
  },
];
export type Project = (typeof projects)[number];

export const contact = {
  email: "ganeshvandana00@gmail.com",
  github: "https://github.com/GaneshVandana",
  linkedin: "https://www.linkedin.com/in/vandana-ganesh/",
};
