/*
 * Architecture diagrams for the case studies, laid out by hand on a grid (SVG units).
 * Style follows two references: Cloudflare's reference architecture diagrams (one diagram,
 * numbered callouts, the numbers explained in a list below it) and the C4 model's notation
 * guidance (every arrow says what flows over it, every diagram has a title and a key).
 * TruckETA: the repository's docs/architecture.md. MetaCharge: the requirements' logical
 * architecture and its "app start with the wallet" sequence (v1.0, Dec 2026).
 */

export type NodeKind = "service" | "topic" | "store" | "outside" | "job";
export type Pt = [x: number, y: number];

export type DiagramNode = {
  id: string;
  kind: NodeKind;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Topics may list several names, one per line. */
  name: string | string[];
  note?: string[];
  /** On the main path: drawn in the accent colour. */
  key?: boolean;
};

export type DiagramEdge = {
  /** The route, corner by corner. The arrowhead is at the last point. */
  path: Pt[];
  label?: string;
  at?: Pt;
  anchor?: "start" | "middle" | "end";
  /** Batch or scheduled flow. */
  dashed?: boolean;
  accent?: boolean;
  /** Arrowheads at both ends. */
  both?: boolean;
  /** Label runs up the line instead of across. */
  rotate?: boolean;
  /** Drawn on top, with a gap cut into lines it crosses. */
  over?: boolean;
  step?: number;
  stepAt?: Pt;
};

export type DiagramGroup = { x: number; y: number; w: number; h: number; label: string; labelX?: number };

/** One drawing of a diagram: the wide one, or the tall one for phones and tablets. */
export type Layout = { width: number; height: number; groups?: DiagramGroup[]; nodes: DiagramNode[]; edges: DiagramEdge[]; note?: string };

export type Diagram = Layout & {
  title: string;
  /** Drawn below 1280px: a portrait version, so the text stays readable on a phone. */
  tall: Layout;
  /** What each numbered callout means, in order. */
  steps: string[];
  key: NodeKind[];
  lines: ("solid" | "dashed" | "both")[];
  note?: string;
};

export const diagrams: Record<"trucketa" | "metacharge", Diagram> = {
  trucketa: {
    title: "How a GPS fix becomes an ETA",
    width: 1340,
    height: 540,
    nodes: [
      { id: "trucks", kind: "outside", x: 20, y: 170, w: 150, h: 80, name: "Trucks", note: ["GPS devices,", "simulated"] },
      { id: "ingest", kind: "service", x: 250, y: 170, w: 150, h: 80, name: "ingest-api", note: ["Checks fixes", "and plans"] },
      { id: "raw", kind: "topic", x: 480, y: 170, w: 150, h: 80, name: ["gps-raw", "route-plans"] },
      { id: "streams", kind: "service", x: 710, y: 150, w: 150, h: 120, name: "tracking-streams", note: ["Kafka Streams:", "resends, position,", "ETAs, windows,", "arrivals"], key: true },
      { id: "out", kind: "topic", x: 940, y: 170, w: 150, h: 80, name: ["route-progress", "stop-events"] },
      { id: "redis", kind: "store", x: 955, y: 22, w: 120, h: 84, name: "Redis", note: ["36 h TTL"] },
      { id: "api", kind: "service", x: 1170, y: 30, w: 150, h: 80, name: "tracking-api", note: ["REST, SSE,", "the live map"] },
      { id: "notifier", kind: "service", x: 1170, y: 170, w: 150, h: 80, name: "notifier", note: ["Window changes,", "arrival once"] },
      { id: "history", kind: "service", x: 1170, y: 310, w: 150, h: 80, name: "history", note: ["Every fix and", "stop, once"] },
      { id: "pg", kind: "store", x: 1185, y: 440, w: 120, h: 86, name: "PostgreSQL", note: ["PostGIS, daily", "partitions"] },
      { id: "travel", kind: "job", x: 710, y: 442, w: 150, h: 80, name: "travel-times", note: ["Paces per map", "tile and hour"] },
    ],
    edges: [
      { path: [[170, 210], [250, 210]], label: "HTTPS", at: [210, 190], step: 1, stepAt: [210, 210] },
      { path: [[400, 210], [480, 210]], label: "acks=all", at: [440, 190], step: 2, stepAt: [440, 210] },
      { path: [[630, 210], [710, 210]], label: "by routeId", at: [670, 190], step: 3, stepAt: [670, 210] },
      { path: [[860, 210], [940, 210]], label: "exactly once", at: [900, 190], step: 4, stepAt: [900, 210] },
      { path: [[1090, 210], [1170, 210]] },
      { path: [[1090, 210], [1130, 210], [1130, 94], [1170, 94]], step: 5, stepAt: [1130, 150] },
      { path: [[1090, 210], [1130, 210], [1130, 334], [1170, 334]] },
      { path: [[1170, 62], [1075, 62]], label: "latest state", at: [1122, 52] },
      { path: [[1290, 170], [1290, 110]], label: "notifications", at: [1280, 145], anchor: "end" },
      { path: [[555, 250], [555, 366], [1170, 366]], label: "gps-raw: every fix", at: [567, 356], anchor: "start" },
      { path: [[1245, 390], [1245, 440]], label: "batches", at: [1235, 420], anchor: "end" },
      { path: [[1185, 482], [860, 482]], label: "fix history", at: [1022, 472], dashed: true },
      { path: [[785, 442], [785, 270]], label: "travel times, as a GlobalKTable", at: [799, 330], anchor: "start", dashed: true, accent: true, over: true, step: 6, stepAt: [785, 410] },
    ],
    tall: {
      width: 400,
      height: 850,
      nodes: [
        { id: "trucks", kind: "outside", x: 34, y: 16, w: 162, h: 70, name: "Trucks", note: ["GPS devices,", "simulated"] },
        { id: "ingest", kind: "service", x: 34, y: 136, w: 162, h: 70, name: "ingest-api", note: ["Checks fixes", "and plans"] },
        { id: "raw", kind: "topic", x: 34, y: 256, w: 162, h: 70, name: ["gps-raw", "route-plans"] },
        { id: "streams", kind: "service", x: 34, y: 376, w: 162, h: 110, name: "tracking-streams", note: ["Kafka Streams:", "resends, position,", "ETAs, windows,", "arrivals"], key: true },
        { id: "out", kind: "topic", x: 34, y: 536, w: 162, h: 70, name: ["route-progress", "stop-events"] },
        { id: "travel", kind: "job", x: 34, y: 760, w: 162, h: 70, name: "travel-times", note: ["Paces per map", "tile and hour"] },
        { id: "redis", kind: "store", x: 246, y: 136, w: 128, h: 80, name: "Redis", note: ["36 h TTL"] },
        { id: "api", kind: "service", x: 236, y: 256, w: 148, h: 70, name: "tracking-api", note: ["REST, SSE,", "the live map"] },
        { id: "notifier", kind: "service", x: 236, y: 376, w: 148, h: 70, name: "notifier", note: ["Window changes,", "arrival once"] },
        { id: "history", kind: "service", x: 236, y: 496, w: 148, h: 70, name: "history", note: ["Fixes (gps-raw)", "and stops, once"] },
        { id: "pg", kind: "store", x: 246, y: 616, w: 128, h: 86, name: "PostgreSQL", note: ["PostGIS, daily", "partitions"] },
      ],
      edges: [
        { path: [[115, 86], [115, 136]], label: "HTTPS", at: [133, 115], anchor: "start", step: 1, stepAt: [115, 111] },
        { path: [[115, 206], [115, 256]], label: "acks=all", at: [133, 235], anchor: "start", step: 2, stepAt: [115, 231] },
        { path: [[115, 326], [115, 376]], label: "by routeId", at: [133, 355], anchor: "start", step: 3, stepAt: [115, 351] },
        { path: [[115, 486], [115, 536]], label: "exactly once", at: [133, 515], anchor: "start", step: 4, stepAt: [115, 511] },
        { path: [[196, 571], [216, 571], [216, 291], [236, 291]] },
        { path: [[196, 571], [216, 571], [216, 411], [236, 411]] },
        { path: [[196, 571], [216, 571], [216, 531], [236, 531]], step: 5, stepAt: [216, 471] },
        { path: [[310, 256], [310, 216]], label: "latest state", at: [302, 240], anchor: "end" },
        { path: [[364, 376], [364, 326]], label: "notifications", at: [356, 356], anchor: "end" },
        { path: [[310, 566], [310, 616]], label: "batches", at: [302, 595], anchor: "end" },
        { path: [[310, 702], [310, 795], [196, 795]], label: "fix history", at: [255, 786], dashed: true },
        { path: [[34, 795], [16, 795], [16, 431], [34, 431]], label: "GlobalKTable", at: [30, 690], anchor: "start", dashed: true, accent: true, over: true, step: 6, stepAt: [16, 730] },
      ],
    },
    steps: [
      "Trucks upload GPS fixes in batches over HTTPS. A device that misses the reply sends the batch again.",
      "ingest-api answers 202 only after Kafka has acknowledged every fix (acks=all); otherwise 503, and the device retries.",
      "Every tracking topic is keyed by routeId, so a route's fixes and its plan meet in the same partition.",
      "tracking-streams drops resends, places each truck by its own clock, and publishes progress, ETAs, delivery windows and arrivals, exactly once.",
      "tracking-api keeps each route's latest state in Redis and pushes it to the map over SSE; notifier sends a customer a new window only when the old one no longer holds; history writes everything to PostgreSQL once.",
      "Every night, travel-times learns how long trucks take to cross each map tile at each hour and hands the table back to tracking-streams.",
    ],
    key: ["service", "topic", "store", "outside", "job"],
    lines: ["solid", "dashed"],
    note: "Traces from the OpenTelemetry agent on every service, metrics in Prometheus, both in Grafana.",
  },
  metacharge: {
    title: "Starting a charge from the app",
    width: 1250,
    height: 520,
    groups: [{ x: 490, y: 12, w: 490, h: 494, label: "AWS Mumbai" }],
    nodes: [
      { id: "driver", kind: "outside", x: 20, y: 40, w: 150, h: 70, name: "Driver app", note: ["iOS and Android"] },
      { id: "scan", kind: "outside", x: 20, y: 150, w: 150, h: 70, name: "Scan and Pay", note: ["Web, no app"] },
      { id: "portal", kind: "outside", x: 20, y: 260, w: 150, h: 70, name: "Owner portal", note: ["Prices, staff"] },
      { id: "chargers", kind: "outside", x: 20, y: 390, w: 150, h: 80, name: "Chargers", note: ["Firmware we", "cannot change"] },
      { id: "cf", kind: "service", x: 270, y: 150, w: 150, h: 70, name: "Cloudflare", note: ["WAF, rate limits"] },
      { id: "nlb", kind: "service", x: 270, y: 390, w: 150, h: 80, name: "Load balancer", note: ["TLS passthrough"] },
      { id: "hub", kind: "service", x: 510, y: 30, w: 170, h: 70, name: "Real-time hub", note: ["Live session"] },
      { id: "core", kind: "service", x: 510, y: 160, w: 170, h: 110, name: "Core API", note: ["Spring Boot 4:", "sessions, pricing,", "wallet, ledger"], key: true },
      { id: "gateway", kind: "service", x: 510, y: 370, w: 170, h: 110, name: "OCPP gateway", note: ["WebSockets, schema", "checks, de-dup,", "command queues"], key: true },
      { id: "pg", kind: "store", x: 810, y: 128, w: 150, h: 88, name: "PostgreSQL", note: ["Record, ledger"] },
      { id: "valkey", kind: "store", x: 810, y: 278, w: 150, h: 88, name: "Valkey", note: ["Locks, limits,", "idempotency"] },
      { id: "payhere", kind: "outside", x: 1080, y: 130, w: 150, h: 70, name: "PayHere", note: ["Cards, top-ups"] },
      { id: "sms", kind: "outside", x: 1080, y: 270, w: 150, h: 70, name: "SMS, email, push" },
    ],
    edges: [
      { path: [[170, 75], [220, 75], [220, 185], [270, 185]] },
      { path: [[170, 185], [270, 185]], label: "HTTPS", at: [245, 175] },
      { path: [[170, 295], [220, 295], [220, 185], [270, 185]] },
      { path: [[420, 200], [510, 200]], label: "REST", at: [465, 181], step: 1, stepAt: [465, 200] },
      { path: [[510, 65], [465, 65], [465, 170], [420, 170]], label: "live updates", at: [474, 130], anchor: "start" },
      { path: [[595, 160], [595, 100]], label: "events", at: [612, 134], anchor: "start", step: 4, stepAt: [595, 130] },
      { path: [[595, 270], [595, 370]], label: "commands, events", at: [612, 324], anchor: "start", both: true, step: 3, stepAt: [595, 320] },
      { path: [[680, 185], [810, 185]], label: "sessions, ledger", at: [745, 170], step: 5, stepAt: [745, 185] },
      { path: [[680, 245], [755, 245], [755, 310], [810, 310]], label: "locks, limits", at: [747, 292], anchor: "end", step: 2, stepAt: [717, 245] },
      { path: [[680, 410], [780, 410], [780, 340], [810, 340]], label: "telemetry", at: [772, 392], anchor: "end" },
      { path: [[670, 160], [670, 116], [1040, 116], [1040, 165], [1080, 165]], label: "holds, capture, refunds", at: [880, 106] },
      { path: [[680, 222], [1040, 222], [1040, 305], [1080, 305]], label: "receipts, alerts", at: [885, 240] },
      { path: [[170, 430], [270, 430]], label: "OCPP 1.6J, WSS", at: [220, 420] },
      { path: [[420, 430], [510, 430]], label: "client certs", at: [465, 420] },
    ],
    tall: {
      width: 400,
      height: 650,
      groups: [{ x: 17, y: 232, w: 366, h: 404, label: "AWS Mumbai", labelX: 200 }],
      nodes: [
        { id: "apps", kind: "outside", x: 24, y: 16, w: 160, h: 76, name: "Apps", note: ["Driver app, Scan", "and Pay, portal"] },
        { id: "chargers", kind: "outside", x: 216, y: 16, w: 160, h: 76, name: "Chargers", note: ["Firmware we", "cannot change"] },
        { id: "cf", kind: "service", x: 24, y: 146, w: 160, h: 62, name: "Cloudflare", note: ["WAF, rate limits"] },
        { id: "nlb", kind: "service", x: 216, y: 146, w: 160, h: 62, name: "Load balancer", note: ["TLS passthrough"] },
        { id: "core", kind: "service", x: 24, y: 262, w: 160, h: 110, name: "Core API", note: ["Spring Boot 4:", "sessions, pricing,", "wallet, ledger"], key: true },
        { id: "gateway", kind: "service", x: 216, y: 262, w: 160, h: 110, name: "OCPP gateway", note: ["WebSockets, schema", "checks, de-dup,", "command queues"], key: true },
        { id: "hub", kind: "service", x: 24, y: 422, w: 160, h: 62, name: "Real-time hub", note: ["Live session"] },
        { id: "valkey", kind: "store", x: 226, y: 412, w: 140, h: 88, name: "Valkey", note: ["Locks, limits,", "idempotency"] },
        { id: "pg", kind: "store", x: 226, y: 532, w: 140, h: 88, name: "PostgreSQL", note: ["Record, ledger"] },
      ],
      edges: [
        { path: [[104, 92], [104, 146]], label: "HTTPS", at: [118, 123], anchor: "start" },
        { path: [[296, 92], [296, 146]], label: "OCPP 1.6J, WSS", at: [284, 123], anchor: "end" },
        { path: [[104, 208], [104, 262]], label: "REST", at: [120, 252], anchor: "start", step: 1, stepAt: [104, 247] },
        { path: [[296, 208], [296, 262]], label: "client certs", at: [284, 252], anchor: "end" },
        { path: [[184, 317], [216, 317]], both: true, step: 3, stepAt: [200, 294] },
        { path: [[104, 372], [104, 422]], label: "events", at: [120, 401], anchor: "start", step: 4, stepAt: [104, 397] },
        { path: [[24, 453], [10, 453], [10, 54], [24, 54]], label: "live updates", at: [14, 330], rotate: true },
        { path: [[184, 352], [200, 352], [200, 456], [226, 456]], step: 2, stepAt: [200, 404] },
        { path: [[184, 352], [200, 352], [200, 576], [226, 576]], step: 5, stepAt: [200, 530] },
        { path: [[296, 372], [296, 412]], label: "telemetry", at: [308, 395], anchor: "start" },
      ],
      note: "On small screens, PayHere and the messaging services are left out; the full diagram shows them.",
    },
    steps: [
      "The driver taps Start. The app calls the core API with an idempotency key, so a retry never starts a second session.",
      "The core API locks the connector and holds the amount in the wallet before the charger is asked to start.",
      "The OCPP gateway sends RemoteStartTransaction over the charger's WebSocket; the charger's StartTransaction is stored once.",
      "Every 30 seconds the charger reports MeterValues, and the real-time hub turns them into a live update in the app.",
      "On stop, the session is finalised once: priced, debited and receipted, with every money movement in the ledger.",
    ],
    key: ["service", "store", "outside"],
    lines: ["solid", "both"],
    note: "Chargers connect only to the OCPP gateway; the apps and the portal only to the core API and the real-time hub.",
  },
};
