import type { Diagram as Data, DiagramEdge, DiagramNode, Layout, NodeKind, Pt } from "@/content/diagrams";
import { cn } from "./ui";

/*
 * An architecture diagram drawn as SVG: boxes by kind (service, Kafka topic, database, outside
 * the system, scheduled job), routed arrows with what flows over them, numbered callouts that
 * match the list under the diagram, and a key. Text stays real text, so it is selectable and
 * read by screen readers and search engines.
 *
 * Each diagram has two drawings: a wide one from 1280px, and a tall one below that, so the
 * text keeps a readable size on phones and tablets instead of shrinking or scrolling sideways.
 */

const R = 9; // corner radius of a bend

/** A route through its corners, each corner rounded. */
function route(points: Pt[]) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const r1 = Math.min(R, Math.hypot(x - px, y - py) / 2);
    const r2 = Math.min(R, Math.hypot(nx - x, ny - y) / 2);
    const ax = x - Math.sign(x - px) * r1;
    const ay = y - Math.sign(y - py) * r1;
    const bx = x + Math.sign(nx - x) * r2;
    const by = y + Math.sign(ny - y) * r2;
    d += ` L${ax},${ay} Q${x},${y} ${bx},${by}`;
  }
  const [lx, ly] = points[points.length - 1];
  return `${d} L${lx},${ly}`;
}

function Node({ n }: { n: DiagramNode }) {
  const names = Array.isArray(n.name) ? n.name : [n.name];
  const lines = n.note ?? [];
  const centred = n.kind === "store";
  const tx = centred ? n.x + n.w / 2 : n.x + 14;
  const anchor = centred ? "middle" : "start";
  // vertical rhythm: names 17 apart, notes 15 apart, the block centred in the box (below the lid for a store)
  const lid = n.kind === "store" ? 10 : 0;
  const block = names.length * 17 + lines.length * 15 + (lines.length ? 4 : 0);
  const top = n.y + lid + (n.h - lid - block) / 2 + 12;
  const nameY = (i: number) => top + i * 17;
  const noteY = (i: number) => top + names.length * 17 + 4 + i * 15;

  return (
    <g>
      {n.kind === "store" ? (
        <>
          <path
            d={`M${n.x},${n.y + 10} v${n.h - 20} a${n.w / 2},10 0 0 0 ${n.w},0 v${-(n.h - 20)}`}
            className="fill-[#0b0b0b] stroke-line-strong"
            strokeWidth={1.25}
          />
          <ellipse cx={n.x + n.w / 2} cy={n.y + 10} rx={n.w / 2} ry={10} className="fill-surface-2 stroke-line-strong" strokeWidth={1.25} />
        </>
      ) : (
        <rect
          x={n.x}
          y={n.y}
          width={n.w}
          height={n.h}
          rx={n.kind === "topic" ? 6 : 12}
          strokeWidth={1.25}
          strokeDasharray={n.kind === "outside" || n.kind === "job" ? "5 4" : undefined}
          className={cn(
            n.key ? "fill-accent/[0.07] stroke-accent" : n.kind === "outside" ? "fill-none stroke-fg-3" : "fill-[#0b0b0b] stroke-line-strong",
            n.kind === "job" && "fill-none stroke-accent/70",
          )}
        />
      )}
      {/* a topic is a log: segments at its tail */}
      {n.kind === "topic" &&
        [0, 1, 2].map((k) => (
          <line
            key={k}
            x1={n.x + n.w - 10 - k * 6}
            x2={n.x + n.w - 10 - k * 6}
            y1={n.y + 14}
            y2={n.y + n.h - 14}
            className="stroke-line-strong"
            strokeWidth={1}
          />
        ))}
      {n.kind === "job" && (
        <text x={n.x + 2} y={n.y - 9} className="fill-accent stroke-bg font-mono text-[10px] tracking-[0.12em] uppercase [paint-order:stroke]" strokeWidth={5}>
          nightly
        </text>
      )}
      {names.map((name, i) => (
        <text key={name} x={tx} y={nameY(i)} textAnchor={anchor} className={cn("font-mono text-[13px]", n.key ? "fill-accent" : "fill-fg")}>
          {name}
        </text>
      ))}
      {lines.map((line, i) => (
        <text key={line} x={tx} y={noteY(i)} textAnchor={anchor} className="fill-fg-2 font-sans text-[11.5px]">
          {line}
        </text>
      ))}
    </g>
  );
}

function Edge({ e, id }: { e: DiagramEdge; id: string }) {
  const d = route(e.path);
  const tone = e.accent ? "stroke-accent" : "stroke-fg-3";
  const head = e.accent ? `${id}-head-accent` : `${id}-head`;
  return (
    <g>
      {e.over && <path d={d} fill="none" className="stroke-bg" strokeWidth={9} />}
      <path
        d={d}
        fill="none"
        className={tone}
        strokeWidth={1.35}
        strokeDasharray={e.dashed ? "6 5" : undefined}
        markerEnd={`url(#${head})`}
        markerStart={e.both ? `url(#${head})` : undefined}
      />
    </g>
  );
}

function Label({ e }: { e: DiagramEdge }) {
  if (!e.label || !e.at) return null;
  const turn = e.rotate ? `rotate(-90 ${e.at[0]} ${e.at[1]})` : undefined;
  // a label laid along its own line: a plain cut-out, so the line doesn't show between the words
  const w = e.label.length * 6.3 + 10;
  return (
    <>
      {e.rotate && <rect x={e.at[0] - w / 2} y={e.at[1] - 10} width={w} height={13} transform={turn} className="fill-bg" />}
      <text
        x={e.at[0]}
        y={e.at[1]}
        transform={turn}
        textAnchor={e.anchor ?? "middle"}
        className={cn("stroke-bg font-mono text-[10.5px] [paint-order:stroke]", e.accent ? "fill-accent" : "fill-fg-3")}
        strokeWidth={5}
        strokeLinejoin="round"
      >
        {e.label}
      </text>
    </>
  );
}

function Step({ n, at }: { n: number; at: Pt }) {
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={11} className="fill-accent stroke-bg" strokeWidth={3} />
      <text x={at[0]} y={at[1] + 4} textAnchor="middle" className="fill-on-accent font-mono text-[11px] font-bold">
        {n}
      </text>
    </g>
  );
}

/** A small sample of each kind for the key. */
function Swatch({ kind }: { kind: NodeKind }) {
  return (
    <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden className="shrink-0">
      {kind === "store" ? (
        <>
          <path d="M3,5 v8 a10,3.5 0 0 0 20,0 v-8" className="fill-[#0b0b0b] stroke-line-strong" />
          <ellipse cx="13" cy="5" rx="10" ry="3.5" className="fill-surface-2 stroke-line-strong" />
        </>
      ) : (
        <rect
          x="1.5"
          y="2.5"
          width="23"
          height="13"
          rx={kind === "topic" ? 2 : 4}
          strokeDasharray={kind === "outside" || kind === "job" ? "3 2" : undefined}
          className={kind === "outside" ? "fill-none stroke-fg-3" : kind === "job" ? "fill-none stroke-accent/70" : "fill-[#0b0b0b] stroke-line-strong"}
        />
      )}
      {kind === "topic" && [17, 20.5].map((x) => <line key={x} x1={x} x2={x} y1="5" y2="13" className="stroke-line-strong" />)}
    </svg>
  );
}

const KIND_LABEL: Record<NodeKind, string> = {
  service: "Service",
  topic: "Kafka topic",
  store: "Database",
  outside: "Outside the system",
  job: "Scheduled job",
};

const LINE_LABEL = {
  solid: "Request or stream",
  dashed: "Batch",
  both: "Both ways",
} as const;

/** One drawing. `id` must be unique on the page: the markers and the dot grid are looked up by it. */
function Canvas({ id, layout, labelledBy }: { id: string; layout: Layout; labelledBy: string }) {
  const over = layout.edges.filter((e) => e.over);
  const under = layout.edges.filter((e) => !e.over);
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-line bg-bg">
      <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="block h-auto w-full" role="img" aria-labelledby={labelledBy}>
        <defs>
          <pattern id={`${id}-dots`} width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" className="fill-white/[0.07]" />
          </pattern>
          {(["head", "head-accent"] as const).map((h) => (
            <marker key={h} id={`${id}-${h}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 z" className={h === "head" ? "fill-fg-3" : "fill-accent"} />
            </marker>
          ))}
        </defs>
        <rect width={layout.width} height={layout.height} fill={`url(#${id}-dots)`} />

        {layout.groups?.map((g) => (
          <g key={g.label}>
            <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={18} fill="none" className="stroke-line-strong" strokeDasharray="7 6" strokeWidth={1.25} />
            <text
              x={g.labelX ?? g.x + 18}
              y={g.y + 4}
              textAnchor={g.labelX != null ? "middle" : "start"}
              className="fill-fg-2 stroke-bg font-mono text-[10px] tracking-[0.14em] uppercase [paint-order:stroke]"
              strokeWidth={8}
            >
              {g.label}
            </text>
          </g>
        ))}

        {under.map((e, i) => (
          <Edge key={`u${i}`} e={e} id={id} />
        ))}
        {layout.nodes.map((n) => (
          <Node key={n.id} n={n} />
        ))}
        {over.map((e, i) => (
          <Edge key={`o${i}`} e={e} id={id} />
        ))}
        {layout.edges.map((e, i) => (
          <Label key={`l${i}`} e={e} />
        ))}
        {layout.edges.map((e, i) => e.step != null && e.stepAt && <Step key={`s${i}`} n={e.step} at={e.stepAt} />)}
      </svg>
    </div>
  );
}

export function Diagram({ id, data, figure }: { id: string; data: Data; figure: number }) {
  const title = `${id}-title`;
  return (
    <figure className="flex flex-col gap-6" aria-labelledby={title}>
      <span id={title} className="label text-[10px] text-fg-2">
        Figure {figure} · {data.title}
      </span>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start lg:gap-12 xl:grid-cols-1 xl:gap-8">
        {/* below 1280px: the tall drawing, beside the steps on a tablet held sideways */}
        <div className="flex w-full max-w-[480px] flex-col gap-3 md:mx-auto lg:mx-0 xl:hidden">
          <Canvas id={`${id}-tall`} layout={data.tall} labelledBy={title} />
          {data.tall.note && <p className="text-[12.5px] leading-5 text-fg-3">{data.tall.note}</p>}
        </div>
        <div className="hidden xl:block">
          <Canvas id={`${id}-wide`} layout={data} labelledBy={title} />
        </div>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_260px] xl:gap-14">
          <ol className="flex flex-col gap-3">
            {data.steps.map((s, i) => (
              <li key={s} className="grid grid-cols-[26px_minmax(0,1fr)] gap-3 text-[15px] leading-6 text-fg-2">
                <span className="mt-0.5 flex size-[22px] items-center justify-center rounded-full bg-accent font-mono text-[11px] font-bold text-on-accent">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-3 border-t border-line pt-5 xl:border-t-0 xl:pt-0">
            <span className="label text-[10px] text-fg-3">Key</span>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 xl:grid-cols-1">
              {data.key.map((k) => (
                <li key={k} className="flex items-center gap-2.5 text-[13px] text-fg-2">
                  <Swatch kind={k} />
                  {KIND_LABEL[k]}
                </li>
              ))}
              {data.lines.map((l) => (
                <li key={l} className="flex items-center gap-2.5 text-[13px] text-fg-2">
                  <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden className="shrink-0">
                    <line x1="2" x2="22" y1="9" y2="9" className="stroke-fg-3" strokeWidth="1.35" strokeDasharray={l === "dashed" ? "4 3" : undefined} />
                    <path d="M19,6 L24,9 L19,12 z" className="fill-fg-3" />
                    {l === "both" && <path d="M7,6 L2,9 L7,12 z" className="fill-fg-3" />}
                  </svg>
                  {LINE_LABEL[l]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {data.note && <figcaption className="border-t border-line pt-4 text-[13px] leading-5 text-fg-3">{data.note}</figcaption>}
    </figure>
  );
}
