/**
 * Every word on the site lives here, so text can change without touching components.
 * Sources: the master CV (00-master-profile/cv/latex/shageeth_cv_master.tex), the TruckETA README,
 * the metasyntax.io README, the MetaCharge requirements documents (v1.0 and v1.1, Dec 2026) and the
 * "Hindu College LMS — Design Concepts" Figma file (its design patterns report, 14 Dec 2026).
 * Home address and phone number are deliberately left out: the public site shows email only.
 */

import type { Brand } from "./brand";

export const site = {
  name: "Shageeth Pratheep",
  shortName: "Shageeth P.",
  legalName: "Shageethpratheep Varatharajan",
  first: "Shageeth",
  last: "Pratheep",
  role: "Software Engineer",
  company: "MetaSyntax (Pvt) Ltd",
  location: "Batticaloa, Sri Lanka",
  city: "Batticaloa",
  timezone: "GMT+5:30",
  url: "https://shageeths-portfolio.vercel.app",
  year: 2026,
  email: "shagith06@gmail.com",
  /** Public copy of the master CV (no phone number). */
  cvPath: "/Shageeth-Pratheep-CV.pdf",
  github: { handle: "VSHAGEETHPRATHEEP06", url: "https://github.com/VSHAGEETHPRATHEEP06" },
  linkedin: { url: "https://www.linkedin.com/in/shageeth-pratheep-varatharajan-333317282" },
  tagline: "Software engineer — backend · security · AI",
  description:
    "Software engineer in Batticaloa, Sri Lanka, and founder of MetaSyntax. I build secure backends in Java and Spring Boot and co-authored TRACES, post-quantum security research for vehicle networks.",
  /** Date of the last content change: used by the sitemap and structured data. */
  updated: "2026-12-21",
  photo: { src: "/shageeth-pratheep.jpg", width: 800, height: 900 },
  university: { name: "University of Ruhuna", url: "https://www.ruh.ac.lk" },
  companyUrl: "https://metasyntax.io",
  keywords: [
    "Shageeth Pratheep",
    "Shageethpratheep Varatharajan",
    "software engineer",
    "software engineer Sri Lanka",
    "Batticaloa",
    "backend engineer",
    "Java",
    "Spring Boot",
    "MetaSyntax",
    "TRACES",
    "post-quantum security",
    "portfolio",
  ],
  /** Skills as the CV lists them; used in structured data and llms.txt. */
  skills: [
    "Java 25",
    "Spring Boot 4",
    "Spring Modulith",
    "Spring Security",
    "PostgreSQL",
    "Redis",
    "Apache Kafka",
    "Kafka Streams",
    "TypeScript",
    "React",
    "Next.js",
    "NestJS",
    "Python",
    "AWS (EC2, ECR, S3)",
    "Docker",
    "GitHub Actions",
    "Testcontainers",
    "ArchUnit",
    "Post-quantum cryptography",
    "Software architecture",
  ],
} as const;

export const nav = [
  { id: "work", label: "Work", num: "02" },
  { id: "shipping", label: "Shipping", num: "03" },
  { id: "experience", label: "Experience", num: "04" },
  { id: "stack", label: "Stack", num: "05" },
  { id: "research", label: "Research", num: "06" },
  { id: "decisions", label: "Decisions", num: "07" },
  { id: "about", label: "About", num: "08" },
  { id: "contact", label: "Contact", num: "09" },
] as const;

export const hero = {
  intro: "I build secure backends, integrations and applied AI that people can trust.",
  more: "Software engineer from Sri Lanka and founder of MetaSyntax.",
  building: "MetaCharge",
};

export const marquee = ["Java", "Spring Boot", "TypeScript", "NestJS", "PostgreSQL", "Kafka", "Post-quantum", "Redis", "AWS"];

/* ---------- projects ---------- */

export type Preview = "metacharge" | "splashplay" | "trucketa" | "traces" | "medusa" | "hindu-college" | "metasyntax";
export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Shorter label for phones. */
  short: string;
  status: "Live" | "In progress" | "Research";
  year: string;
  summary: string;
  points: string[];
  stack: string[];
  links: { label: string; href: string }[];
  preview: Preview;
  /** Company logo shown on the project page. */
  logo?: Brand;
};

export const projects: Project[] = [
  {
    slug: "metacharge",
    title: "MetaCharge",
    category: "Product design · iOS + Android",
    short: "Product design",
    status: "In progress",
    year: "2026",
    summary:
      "MetaSyntax's EV charging platform: one app for drivers and charger owners, a Scan and Pay web page, an owner portal and an OCPP charging station management system.",
    points: [
      "Drivers find a charger, start with the app or an RFID card, watch the session live and pay only for the energy they use.",
      "Owners run chargers, prices, staff and alerts from the same app and a web portal.",
      "Requirements (PRD) and Phase 1 design done in December 2026.",
    ],
    stack: ["React Native", "Expo", "Java 25", "Spring Boot 4", "OCPP 1.6J", "PostgreSQL"],
    links: [],
    preview: "metacharge",
  },
  {
    slug: "splashplay-villa",
    title: "SplashPlay Villa",
    category: "Resort POS · booking · ERP",
    short: "Resort POS · ERP",
    status: "Live",
    year: "2026",
    summary:
      "Live client system: one Spring Modulith backend for an offline-first POS, the guest booking website and an ERP. 450+ Java source files, 80 Flyway migrations and 30 Architecture Decision Records.",
    points: [
      "Zero double bookings across every sales channel, guaranteed by PostgreSQL exclusion constraints (btree_gist), CHECKed capacity counters and partial unique indexes, so correctness never depends on caches or application checks.",
      "Offline POS sync: tills queue sales in an IndexedDB outbox and post them to a sync API that re-prices and validates every bill; one pricing algorithm proven identical in Java and TypeScript by shared test vectors.",
      "ERP modules: self-posting double-entry ledger, bank reconciliation and tax returns, with domain events delivered through a transactional outbox and an Idempotency-Key on every retryable mutation.",
    ],
    stack: ["Java 25", "Spring Boot 4", "Spring Modulith", "PostgreSQL", "Flyway", "TypeScript"],
    links: [{ label: "splashplayvilla.com", href: "https://www.splashplayvilla.com" }],
    preview: "splashplay",
  },
  {
    slug: "trucketa",
    title: "TruckETA",
    category: "Event streaming · Kafka Streams",
    short: "Event streaming",
    status: "In progress",
    year: "2026",
    summary:
      "Delivery tracking with honest ETAs and proof of arrival: truck GPS through Kafka, route progress and ETAs in Kafka Streams, arrivals confirmed only by evidence, and calibrated delivery windows pushed to customers.",
    points: [
      "Arrivals are confirmed from geofence, speed and dwell evidence; a fix a device sends twice is counted once.",
      "A 90% delivery window, calibrated on last week's ETAs, held 89.6% of arrivals over eight simulated test weeks.",
      "A Gatling load test found the first limit on a laptop; with one Redis call per batch, 99.8% of updates reach the map within 0.5 s at 1,000 fixes a second.",
      "After a Streams instance was killed under load, lag was back to normal in 12 s. Terraform for AWS is written and checked in CI, not applied yet.",
    ],
    stack: ["Java 25", "Spring Boot 4", "Kafka Streams", "PostGIS", "Redis", "OpenTelemetry", "Terraform"],
    links: [{ label: "GitHub", href: "https://github.com/VSHAGEETHPRATHEEP06/trucketa" }],
    preview: "trucketa",
  },
  {
    slug: "traces",
    title: "TRACES",
    category: "Security research · post-quantum + AI defence",
    short: "Security research",
    status: "Research",
    year: "2025 – 2026",
    summary:
      "Co-authored final-year research: a post-quantum, blockchain and language-model defence against telemetry, impersonation and Sybil attacks in software-defined vehicular networks.",
    points: [
      "Post-quantum beacon encryption (Kyber-768, Falcon-1024) and a threshold-signed controller plane.",
      "A three-armed detection cascade (rules, classifier, autoencoder) with a language-model classifier, and a permissioned blockchain that records every mitigation.",
      "In ns-3.35 with SUMO (200 vehicles, DSRC 802.11p) against four published baselines: MCC 0.776 vs 0.455, information leakage cut from 0.662 to 0.090, all nine forged control commands rejected.",
    ],
    stack: ["ns-3", "SUMO", "Kyber-768", "Falcon-1024", "Hyperledger Fabric", "Python", "C++"],
    links: [],
    preview: "traces",
  },
  {
    slug: "medusa",
    title: "MEDUSA",
    category: "Trilingual marketplace",
    short: "Marketplace",
    status: "Live",
    year: "2026",
    summary:
      "Live multi-vendor marketplace: a 21-module Spring Boot modular monolith with boundaries enforced by Spring Modulith and ArchUnit, and trilingual (English, Sinhala, Tamil) Next.js front ends.",
    points: [
      "Transactional outbox, Idempotency-Key on checkout and payments, AES-256-GCM field encryption and Testcontainers integration tests.",
      "Deployed on AWS: Dockerised API on EC2 behind Cloudflare Tunnel with no inbound ports, GitHub Actions to Amazon ECR through OIDC, nightly encrypted backups.",
    ],
    stack: ["Spring Boot 4", "Spring Modulith", "PostgreSQL", "Next.js", "AWS", "Docker"],
    links: [{ label: "themedusa.lk", href: "https://www.themedusa.lk" }],
    preview: "medusa",
  },
  {
    slug: "hindu-college-lms",
    title: "Hindu College LMS",
    category: "School LMS · Six portals",
    short: "School LMS",
    status: "In progress",
    year: "2026",
    summary:
      "A learning and school management system for Batticaloa Hindu College: one system for the admin, the principal, teachers, office and technical staff, students and parents, in Tamil, Sinhala and English.",
    points: [
      "Designed in Figma first: 503 screens across six portals and the shared sign-in pages, each on desktop and mobile, in light and dark themes.",
      "A design system of 59 component sets and 50 colour variables, with Tamil and Sinhala versions of key screens and empty, loading, error and no-access states.",
      "Built around how the school works: teachers mark attendance offline and it syncs later; deputy principals, sectional heads and class teachers get their own access levels; private records need extra access; parents on basic phones get SMS in their own language.",
    ],
    stack: ["Figma", "Design system", "Figma Plugin API", "Tamil · Sinhala · English"],
    links: [],
    preview: "hindu-college",
  },
  {
    slug: "metasyntax-io",
    title: "metasyntax.io",
    category: "Company website · React",
    short: "Company website",
    status: "Live",
    year: "2026",
    summary: "The official website of MetaSyntax (Pvt) Ltd, my software company in Batticaloa.",
    points: ["React 18 and Vite 5 on the front end, a small Express 4 server, and email through Resend."],
    stack: ["React", "Vite", "Express", "Resend"],
    links: [{ label: "metasyntax.io", href: "https://metasyntax.io" }],
    preview: "metasyntax",
    logo: "metasyntax",
  },
];

/* ---------- MetaCharge (detail page) ---------- */

export type ChargerTone = "free" | "use" | "live" | "off";
export const metacharge = {
  app: "MetaCharge",
  device: "iPhone",
  status: "In progress",
  facts: [
    ["Parts", "Driver app for iPhone and Android, a Scan and Pay web page, an owner portal and an OCPP charging station management system"],
    ["Stack", "React Native with Expo; Java 25 and Spring Boot 4 with a separate OCPP gateway; PostgreSQL, Valkey; AWS"],
    ["Chargers", "OCPP 1.6J over secure WebSocket, ready for 2.0.1. First unit: 40 kW DC, CCS2"],
    ["Payments", "PayHere wallet top-ups and card holds; only the actual cost is taken; a double-entry ledger; no card data on our servers"],
    ["Never charged twice", "Idempotency keys, OCPP message de-duplication, connector locks and four layers of rate limits"],
    ["RFID cards", "MIFARE cards with spending limits, an alert on every use and instant blocking"],
    ["Languages", "English, Sinhala and Tamil"],
  ] as [string, string][],
  phases: [
    ["P1", "Driver app, Scan and Pay, owner portal, OCPP gateway, wallet, card holds, RFID, receipts"],
    ["P2", "More sites, reservations, fleet accounts, LankaQR, smart charging"],
    ["P3", "OCPP 2.0.1, Plug and Charge, roaming between networks"],
  ] as [string, string][],
  /** Sample chargers shown in the phone. */
  chargers: [
    { name: "Kallady Fast Charger", id: "BTC-01", plug: "CCS2 · 40 kW DC", where: "1.2 km · Kallady", tag: "Free", tone: "free" as ChargerTone, price: 92 },
    { name: "Trinco Road", id: "BTC-02", plug: "Type 2 · 22 kW AC", where: "2.8 km · Batticaloa town", tag: "In use", tone: "use" as ChargerTone, price: 70 },
    { name: "Pasikudah Beach", id: "PSK-01", plug: "CCS2 · 60 kW DC", where: "34 km · Pasikudah", tag: "Offline", tone: "off" as ChargerTone, price: 95 },
  ],
};

/* ---------- numbers, about, experience, research, contact ---------- */

export const metrics = [
  { value: "0.776", label: "MCC in TRACES, against 0.455 for the best baseline" },
  { value: "450+", label: "Java source files in the SplashPlay Villa platform" },
  { value: "21", label: "modules in the MEDUSA modular monolith" },
  { value: "99.8%", label: "of TruckETA updates on the map within 0.5 s at 1,000 fixes/s" },
];

export const about = {
  headA: "Secure systems, built so people can simply",
  headB: "trust them.",
  text: "I design and ship production backends that stay correct under load: modular monoliths, transactional outboxes, idempotent APIs and guarantees the database itself enforces. I run MetaSyntax, a small software company in Batticaloa, and I like work where careful engineering protects real people.",
  columns: [
    { label: "Education", title: "Computer Engineering", sub: "B.Sc. · University of Ruhuna · results pending" },
    { label: "Building", title: "MetaSyntax", sub: "Founder & lead software engineer", logo: "metasyntax" as Brand },
    { label: "Focus", title: "Backend · security · AI", sub: "Java · TypeScript · Python" },
  ],
  now: ["Leading MetaSyntax (Pvt) Ltd as founder", "Part-time software engineer at DreamX Tech", "Building MetaCharge and TruckETA"],
};

export type Commit = {
  hash: string;
  type: "feat" | "research" | "merge" | "init";
  title: string;
  where: string;
  when: string;
  head?: boolean;
  lane: 0 | 1;
  details: string[];
  logo?: Brand;
};

export const experience: Commit[] = [
  {
    hash: "e4c1a07",
    type: "feat",
    title: "Founder & Lead Software Engineer",
    where: "MetaSyntax (Pvt) Ltd",
    when: "Sep 2026 – Present",
    head: true,
    lane: 0,
    logo: "metasyntax",
    details: [
      "Founded a software company (incorporated Oct 2026); lead architecture, client requirements (PRDs, quotations, agreements), code review and delivery for a small team of developers.",
      "Shipped two live client platforms on one engineering standard: Java 25 / Spring Boot 4 / Spring Modulith modular monoliths on PostgreSQL, Flyway migrations, an ADR for every architecture decision, Testcontainers and ArchUnit tests, CI/CD to AWS.",
      "Delivered and handed over a school website and LMS for Periyakallar Vinayagar Vidyalayam.",
    ],
  },
  {
    hash: "b7a20d4",
    type: "feat",
    title: "Software Engineer (part-time)",
    where: "DreamX Tech · EduPlatform",
    when: "Oct 2026 – Present",
    lane: 0,
    details: [
      "Built the student-management backend on PostgreSQL (Supabase): schema migrations, RPC functions and row-level-security policies; moved NIC numbers behind a separately audited reveal call and rewrote the list query to count in one pass.",
      "Built shared React component packages published to GitHub Packages and shipped admin and registration features through Jira tickets, pull-request reviews and CI builds.",
    ],
  },
  {
    hash: "9b2f6d1",
    type: "research",
    title: "TRACES, final-year research",
    where: "University of Ruhuna",
    when: "Dec 2025 – Oct 2026",
    lane: 1,
    details: [
      "Co-authored TRACES, a post-quantum, blockchain and language-model defence against telemetry, impersonation and Sybil attacks in software-defined vehicular networks.",
      "Evaluated in ns-3.35 with SUMO (200 vehicles): MCC 0.776 against 0.455 for the strongest baseline.",
    ],
  },
  {
    hash: "71d0e3a",
    type: "merge",
    title: "Software Engineer Intern",
    where: "Neirah Tech Solution (Pvt) Ltd",
    when: "Jun – Dec 2025",
    lane: 1,
    details: [
      "Optimized backend services and built an internal HR Management System (TypeScript, React.js, Node.js) in an agile team.",
      "Took part in RESTful API design, mandatory code reviews and automated testing for robust deployments.",
    ],
  },
  {
    hash: "c3a8f52",
    type: "feat",
    title: "Backend Developer (part-time)",
    where: "Softcox",
    when: "Feb 2025 – Jan 2026",
    lane: 0,
    details: [
      "Designed and developed scalable backend architectures using Java and Spring Boot, ensuring high availability.",
      "Built and maintained secure RESTful APIs with JPA mapping, focusing on efficiency and reliability.",
      "Diagnosed and resolved complex server-side issues, reducing downtime and improving application performance.",
    ],
  },
  {
    hash: "0a1d2e9",
    type: "init",
    title: "B.Sc. Computer Engineering",
    where: "University of Ruhuna",
    when: "2022 – 2026",
    lane: 0,
    details: ["Final-year examinations completed; results pending. GPA 3.34.", "Final-year research: TRACES."],
  },
];

export const research = {
  title: "TRACES: defending software-defined vehicle networks",
  text: "Final-year research on defending software-defined vehicular networks: post-quantum beacon encryption with Kyber-768 and Falcon-1024, a threshold-signed controller plane, a detection cascade of rules, a classifier and an autoencoder with a language-model classifier, and a permissioned blockchain that records every mitigation.",
  tags: ["ns-3", "SUMO", "Kyber-768", "Falcon-1024", "Blockchain"],
  meta: "Final-year research · University of Ruhuna · Dec 2025 – Oct 2026",
  report: [
    ["Detection MCC vs strongest baseline", "0.776 vs 0.455"],
    ["Information leakage", "0.662 → 0.090"],
    ["Forged control commands rejected", "9 of 9"],
    ["Vehicles simulated, DSRC 802.11p", "200"],
  ] as [string, string][],
  v2i: {
    title: "PQ-secure V2I telemetry protocol",
    text: "Replaced RSA and ECDSA in V2I telemetry with Kyber-768 and Falcon-1024 on 802.11p DSRC.",
    bench: [
      ["Key generation", "1.2 ms"],
      ["Encapsulation", "0.85 ms"],
      ["Decapsulation", "0.92 ms"],
      ["Re-keying", "1.1 ms"],
    ] as [string, string][],
  },
};

/**
 * Short answers to the questions people (and answer engines) ask about me. Shown in the About
 * section and marked up as FAQPage structured data on the home page. Facts only from this file.
 */
export const faq: [question: string, answer: string][] = [
  [
    "Who is Shageeth Pratheep?",
    "Shageeth Pratheep (Shageethpratheep Varatharajan) is a software engineer from Batticaloa, Sri Lanka, and the founder of MetaSyntax (Pvt) Ltd. He designs and ships production backends in Java and Spring Boot, and co-authored TRACES, post-quantum security research for software-defined vehicle networks.",
  ],
  [
    "What does Shageeth Pratheep work on?",
    "He leads MetaSyntax, a small software company in Batticaloa, and works part-time as a software engineer at DreamX Tech. He is building MetaCharge (an EV charging app), TruckETA (event-driven delivery tracking with Kafka Streams) and the Hindu College LMS. His client work includes the SplashPlay Villa resort POS and ERP and the MEDUSA marketplace.",
  ],
  [
    "Which technologies does he use?",
    "Java 25, Spring Boot 4 and Spring Modulith; PostgreSQL, Redis and Kafka; TypeScript with React, Next.js and NestJS; and AWS (EC2, ECR, S3) with Docker and GitHub Actions. He tests with JUnit 5, Testcontainers, ArchUnit and Playwright, and records architecture decisions as ADRs.",
  ],
  [
    "What is TRACES?",
    "TRACES is his co-authored final-year research at the University of Ruhuna: a post-quantum, blockchain and language-model defence for software-defined vehicle networks. In ns-3 with SUMO (200 vehicles) it reached an MCC of 0.776 against 0.455 for the strongest published baseline, and cut information leakage from 0.662 to 0.090.",
  ],
  [
    "Where did he study?",
    "B.Sc. in Computer Engineering at the University of Ruhuna, Sri Lanka (2022 – 2026). His final-year examinations are complete and results are pending; his GPA is 3.34.",
  ],
  [
    "Is he available for work, and how can I contact him?",
    "Yes. He is open to software engineering work, collaborations and research conversations. Email shagith06@gmail.com, or find him on GitHub (VSHAGEETHPRATHEEP06) and LinkedIn. His CV is on this site.",
  ],
];

export const contact = {
  heading: "Let's talk",
  text: "Open to software engineering work, collaborations and research conversations.",
};

/* ---------- stack, engineering decisions, open source, case studies ---------- */

/** Skills by area, as in the master CV. `usedIn` names projects on this site that use them. */
export const stack: { area: string; items: string[]; usedIn?: string[] }[] = [
  {
    area: "Java & Spring",
    items: ["Java 25", "Spring Boot 4", "Spring Modulith", "Spring Security", "OAuth2 / JWT", "Spring Data JPA / Hibernate", "jOOQ", "Flyway"],
    usedIn: ["splashplay-villa", "medusa", "trucketa"],
  },
  {
    area: "Architecture",
    items: ["REST / OpenAPI", "Modular monoliths", "Microservice boundaries", "Domain events", "Kafka · Kafka Streams", "Avro · Schema Registry", "Transactional outbox", "Idempotency", "State machines"],
    usedIn: ["trucketa", "medusa", "splashplay-villa"],
  },
  {
    area: "Databases",
    items: ["PostgreSQL", "Schema design", "Constraints and indexing", "Row-level security", "Query tuning", "Redis", "MySQL", "MongoDB"],
    usedIn: ["splashplay-villa", "trucketa", "medusa"],
  },
  { area: "Cloud & DevOps", items: ["AWS: EC2, ECR, S3", "Docker", "GitHub Actions CI/CD", "Linux", "Cloudflare"], usedIn: ["medusa", "trucketa"] },
  { area: "Testing & quality", items: ["JUnit 5", "Testcontainers", "ArchUnit", "Playwright", "Code review", "ADRs"], usedIn: ["splashplay-villa", "medusa", "trucketa"] },
  { area: "Front end & other", items: ["TypeScript", "React", "Next.js", "NestJS", "Python", "Agile / Scrum", "Jira"], usedIn: ["metasyntax-io", "medusa"] },
  {
    area: "Research & security",
    items: ["Post-quantum cryptography", "Hyperledger Fabric", "NS-3 / SUMO", "Autoencoder IDS", "LLM-based anomaly detection", "SDN / V2X"],
    usedIn: ["traces"],
  },
];

/** TruckETA's architecture decision records, each in one line. Source: the repository's docs/adr. */
export const decisions = {
  repo: "https://github.com/VSHAGEETHPRATHEEP06/trucketa",
  base: "https://github.com/VSHAGEETHPRATHEEP06/trucketa/blob/main/docs/adr/",
  items: [
    ["0001", "record-architecture-decisions", "Record architecture decisions", "Every decision with a real alternative gets a short record: context, decision, consequences. A changed decision gets a new record."],
    ["0002", "java-25-and-spring-boot-4", "Java 25 and Spring Boot 4.2", "The current LTS and Spring Boot 4.2, as one Maven multi-module build."],
    ["0003", "kafka-streams-for-stream-processing", "Kafka Streams for stream processing", "Stream processing runs as Kafka Streams inside a Spring Boot application."],
    ["0004", "key-every-topic-by-route-id", "Key every tracking topic by routeId", "Every tracking topic is keyed by routeId with the same partition count, so they are co-partitioned."],
    ["0005", "event-time-from-the-device-clock", "Event time from the device clock", "Windows and joins run on the device's clock; a late fix is counted but never moves a truck backwards."],
    ["0006", "avro-with-schema-registry", "Avro with Schema Registry, BACKWARD", "Avro schemas live in one contracts module, with classes generated at build time and BACKWARD compatibility by default."],
    ["0007", "delivery-guarantees", "At-least-once at the edge, exactly-once inside", "The ingest API answers 202 only once Kafka has every fix (acks=all), otherwise 503 and the device resends."],
    ["0008", "topics-created-outside-the-applications", "Topics are created outside the applications", "Topics are infrastructure: created by one script, locally and in AWS, with auto-creation off on the broker."],
    ["0009", "arrival-as-a-dwell-based-state-machine", "Arrival detection as a dwell-based state machine", "A stop is reached only on evidence, not one fix in a geofence: 0.3 false alerts per 100 stops, against 263."],
    ["0010", "calibrated-delivery-windows", "Calibrated delivery windows", "Travel-time quantiles from history, and windows calibrated by split conformal prediction."],
    ["0011", "redis-and-server-sent-events-for-the-live-map", "Redis and Server-Sent Events for the live map", "The latest plan and progress of each route in Redis, pushed to the map over SSE."],
    ["0012", "replace-failed-stream-threads", "Replace failed stream threads", "A failed Streams thread is replaced; under exactly-once no fix is lost or counted twice."],
    ["0013", "drop-device-resends-in-a-window-of-receive-time", "Drop device resends by pingId", "The first processor drops a copy received within 10 minutes, so a resent upload counts once."],
    ["0014", "fix-history-in-postgresql-with-postgis", "History in PostgreSQL and PostGIS", "Every fix and stop change written once, in daily partitions kept for 14 days."],
    ["0015", "travel-times-per-map-tile-and-hour", "Travel times per map tile and hour", "Zoom-16 map tiles instead of a road network; paces per tile and hour, built nightly, read as a GlobalKTable."],
    ["0016", "why-etas-ran-late-far-ahead", "Why ETAs ran late far ahead", "Bias checked by the ETA's own horizon, time at stops and stops out of order: median error 1.2 min, against 4.8."],
    ["0017", "delivery-windows-by-split-conformal-prediction", "Delivery windows per horizon", "Windows calibrated one horizon at a time, on the ETAs really shown: 89.6% coverage over eight test weeks."],
    ["0018", "notifications-by-tolerance-and-rate-limit", "Notifications by tolerance and rate limit", "A new window only when the old one no longer holds, at most every 5 minutes: 1.48 window messages per stop."],
    ["0019", "traces-with-the-opentelemetry-agent-metrics-in-prometheus", "Traces across the Kafka hops", "The OpenTelemetry Java agent traces every service with no code; metrics in Prometheus; both in Grafana."],
    ["0020", "load-test-with-simulated-devices-and-a-shorter-session-timeout", "A load test with simulated devices", "Gatling drives one simulated device per truck; a 10 s session timeout cut recovery from 48 s to 12 s."],
    ["0021", "progress-to-redis-in-one-script-call-per-batch", "One Redis script call per batch", "A poll's progress goes to Redis in one call: 99.8% of updates on the map within 0.5 s at 1,000 fixes/s."],
    ["0022", "deploy-to-aws-with-terraform", "Deploy to AWS with Terraform", "ECS Fargate, MSK, ElastiCache and RDS in two Terraform roots. Proposed: checked in CI, not applied yet."],
  ] as [num: string, file: string, title: string, line: string][],
};

/** Public repositories shown under Shipping, in this order. Language, stars and last push come from GitHub. */
export const openSource: { name: string; note?: string }[] = [
  { name: "trucketa", note: "Delivery tracking on Kafka Streams: ETAs, calibrated delivery windows and proof of arrival." },
  { name: "Shageeths-Portfolio", note: "This site: Next.js 16, React 19, GSAP, Lenis and Three.js." },
  { name: "AuthAPI" },
  { name: "RBAC-System" },
  { name: "pharmacy-inventory-system" },
  { name: "BookManagement-System" },
];

export type CaseStudy = {
  problem: string;
  constraints: string[];
  approach: string[];
  tradeoffs: string[];
  result: string[];
  /** Its architecture diagram, in src/content/diagrams.ts. */
  diagram: "trucketa" | "metacharge";
};

/** Case studies on the project pages. TruckETA: its README, architecture page and ADRs. MetaCharge: its requirements (v1.0, Dec 2026). */
export const caseStudies: Record<string, CaseStudy> = {
  trucketa: {
    problem:
      "Track thousands of trucks from GPS that arrives late, out of order and sometimes twice; give every stop a delivery window that really holds; and say a truck has arrived only when there is evidence.",
    constraints: [
      "Devices add noise and jumps, lose signal, upload their backlog after the live fix, and now and then send an upload twice.",
      "A 90% delivery window has to contain the real arrival about 90% of the time.",
      "A change should reach the customer within two seconds of the fix, and only when it matters.",
      "Losing any single instance must not lose or double-count data.",
    ],
    approach: [
      "Every tracking topic keyed by routeId and co-partitioned, with Avro contracts in Schema Registry.",
      "Kafka Streams on event time: drop resends, position by the device clock, progress along the plan, two ETAs, calibrated windows and dwell-based arrival detection.",
      "At-least-once at the edge (202 only after acks=all) and exactly-once inside the stream processing.",
      "A nightly job learns travel times per map tile and hour from the PostGIS history; the Streams app reads them back as a GlobalKTable.",
      "Redis and Server-Sent Events for the live map; OpenTelemetry traces across every Kafka hop.",
    ],
    tradeoffs: [
      "Map tiles of about 600 m instead of a road network, so there is no map matching to build or maintain.",
      "An arrival waits for evidence of a real stop instead of the first fix inside a geofence; false alerts fall from 263 to 0.3 per 100 stops.",
      "A 10 s session timeout instead of Kafka's default 45 s, so the lag is back to normal 12 s after an instance dies, instead of 48.",
      "Every number comes from simulated trucks on one laptop. None is from a real fleet yet.",
    ],
    result: [
      "99.8% of updates on the map within 0.5 s at 1,000 fixes a second (p99 0.45 s).",
      "ETA error, median / p90: 1.2 / 4.7 min, against 4.8 / 13.0 min for distance over speed.",
      "The 90% window held 89.6% of arrivals over eight test weeks, 7.0 min wide on average.",
      "0.3 false arrival alerts per 100 stops; a 75 m geofence gives 263.",
      "Lag back to normal 12 s after killing one of two Streams instances under load.",
    ],
    diagram: "trucketa",
  },
  metacharge: {
    problem:
      "One app for EV drivers and charger owners in Sri Lanka: find a working charger, start in seconds, pay only for the energy used, and never be charged twice.",
    constraints: [
      "The charger is a black box: its firmware cannot be changed, and it speaks OCPP 1.6J over secure WebSocket.",
      "Fewer than 50 chargers in year one, but the design must reach about 2,000 connectors without re-architecture.",
      "Public sessions need internet at the site; only fleet RFID cards work offline.",
      "The PUCSL Code of Practice and Sri Lanka's Personal Data Protection Act; no card data on our servers.",
      "Targets: 97% of starts succeed, 97% charger availability, energy flowing within 30 s of a tap (p90), and no duplicate or wrong charge left unresolved.",
    ],
    approach: [
      "Chargers talk only to an OCPP gateway (WebSockets, schema checks, de-duplication, a command queue per charger); apps and the portal talk only to the core API and a real-time hub.",
      "Java 25, Spring Boot 4 and Spring Modulith for the core; PostgreSQL as the record, with a double-entry ledger; Valkey for locks, rate limits and the idempotency cache.",
      "PayHere places a hold first; only the actual cost is captured and the rest is released.",
      "Idempotency keys, OCPP message de-duplication, uniqueness rules in the database, connector locks and four layers of rate limits.",
      "React Native with Expo for one iOS and Android app; Next.js for the Scan and Pay page.",
    ],
    tradeoffs: [
      "Few moving parts at launch: a transactional outbox in PostgreSQL and Valkey Streams for telemetry, with Kafka kept as the path to scale.",
      "OCPP 1.6 cannot show prices on the charger, so prices are in the app, on the web page and on a decal at the charger.",
      "RFID card numbers identify a card but do not prove who holds it, so cards get spending caps, an alert on every use and instant blocking.",
      "AWS Mumbai, the closest full AWS region to Sri Lanka, checked against the data protection rules on transfers.",
    ],
    result: [
      "Requirements and the Phase 1 design were finished in December 2026.",
      "The targets above are what the build will be tested against. Nothing is measured yet.",
    ],
    diagram: "metacharge",
  },
};
