"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { metacharge, type ChargerTone } from "@/content/site";
import { Play } from "./icons";
import { cn } from "./ui";

/*
 * A working mock of the MetaCharge app inside an iPhone frame, drawn in the app's own design
 * language (white screens, #F3F3F3 cards, black buttons, aqua for energy). The screen is laid out
 * at the iPhone's 393 x 852 points and scaled to fit the frame. All data in it is sample data.
 */

const W = 393;
const H = 852;
const START = 42; // battery % when the sample session starts
const GOAL = 80; // the driver's stop point
const KWH_PER_PCT = 0.6; // a 60 kWh battery

type Screen = "home" | "charger" | "live" | "done" | "activity" | "wallet" | "account" | "today" | "fleet" | "alerts";

const money = (n: number) => "LKR " + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/* ---------- icons (24 px grid, 1.75 to 2 px strokes, like the app) ---------- */

const paths: Record<string, ReactNode> = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  zap: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></>,
  list: <path d="M4 6h16M4 12h16M4 18h10" />,
  wallet: <><rect x="3" y="6" width="18" height="14" rx="3" /><path d="M3 10h18M16 15h2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2Z" /><path d="M10 21h4" /></>,
  left: <path d="m15 5-7 7 7 7" />,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  car: <><path d="M5 17h14v-5l-2-5H7l-2 5v5Z" /><path d="M5 12h14" /><circle cx="8" cy="17" r="1.5" /><circle cx="16" cy="17" r="1.5" /></>,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z" /></>,
  shield: <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />,
  thermo: <><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z" /></>,
  wifioff: <><path d="m3 3 18 18" /><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.4-1.7M12 20h.01" /></>,
  plug: <><path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8Z" /><path d="M12 17v4" /></>,
  check: <path d="m5 12 5 5 9-10" />,
  card: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M7 15h4" /></>,
  msg: <path d="M4 5h16v11H9l-5 4V5Z" />,
};

function Icon({ name, size = 24, sw = 1.75, className }: { name: string; size?: number; sw?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {paths[name]}
    </svg>
  );
}

/* ---------- app building blocks, after the MetaCharge components ---------- */

const TONE: Record<ChargerTone | "maint", string> = {
  free: "bg-[#E7F6EC] text-[#2A9D55]",
  use: "bg-[#E8E8E8] text-[#6B6B6B]",
  live: "bg-[#E3F6FD] text-[#0E7C8C]",
  off: "bg-[#FDECEC] text-[#D93B3B]",
  maint: "bg-[#FFF3D6] text-[#D99A0B]",
};

function Tag({ tone, children }: { tone: keyof typeof TONE; children: ReactNode }) {
  return <span className={cn("shrink-0 rounded-[12px] px-[10px] py-1 text-[12px] leading-4 font-medium", TONE[tone])}>{children}</span>;
}

function Header({ title, sub, right, small }: { title: string; sub?: string; right?: ReactNode; small?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 pt-1.5 pb-1">
      <div className="min-w-0 flex-1">
        <p className={cn("font-bold text-black", small ? "text-[20px] leading-[26px] font-semibold tracking-[-0.3px]" : "text-[30px] leading-9 tracking-[-0.6px]")}>{title}</p>
        {sub && <p className="text-[14px] leading-5 text-[#6B6B6B]">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

function Card({ children, className, onClick, label }: { children: ReactNode; className?: string; onClick?: () => void; label?: string }) {
  const cls = cn("flex w-full flex-col gap-1 rounded-[18px] bg-[#F3F3F3] p-4 text-left", className);
  return onClick ? (
    <button type="button" onClick={onClick} aria-label={label} className={cn(cls, "transition active:scale-[0.98]")}>
      {children}
    </button>
  ) : (
    <div className={cls}>{children}</div>
  );
}

function Btn({ children, onClick, kind = "black", small, disabled, icon }: { children: ReactNode; onClick?: () => void; kind?: "black" | "grey" | "white"; small?: boolean; disabled?: boolean; icon?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex items-center justify-center gap-2 font-semibold transition active:scale-[0.98] disabled:opacity-35",
        small ? "rounded-[18px] px-4 py-[9px] text-[15px] font-medium" : "w-full rounded-[14px] px-5 py-[15px] text-[16px]",
        kind === "black" && "bg-black text-white",
        kind === "grey" && "bg-[#F3F3F3] text-black",
        kind === "white" && "border border-[#E5E5E5] bg-white text-black",
      )}
    >
      {icon && <Icon name={icon} size={18} sw={2} />}
      {children}
    </button>
  );
}

function IconCircle({ name, tone = "bg-[#F3F3F3] text-black", d = 40 }: { name: string; tone?: string; d?: number }) {
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-full", tone)} style={{ width: d, height: d }}>
      <Icon name={name} size={20} />
    </span>
  );
}

function Row({ icon, title, sub, right, tone }: { icon: string; title: string; sub?: string; right?: string; tone?: string }) {
  return (
    <div className="flex items-center gap-4 py-2.5">
      <IconCircle name={icon} tone={tone} />
      <div className="min-w-0 flex-1">
        <p className="text-[16px] leading-[22px] font-medium text-black">{title}</p>
        {sub && <p className="text-[14px] leading-5 text-[#6B6B6B]">{sub}</p>}
      </div>
      {right && <span className="text-right text-[14px] text-[#6B6B6B]">{right}</span>}
    </div>
  );
}

function Section({ title, link }: { title: string; link?: string }) {
  return (
    <div className="flex items-center gap-2">
      <p className="flex-1 text-[18px] leading-6 font-semibold tracking-[-0.2px] text-black">{title}</p>
      {link && <span className="text-[15px] font-medium text-[#0E7C8C]">{link}</span>}
    </div>
  );
}

function Progress({ frac }: { frac: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E8E8E8]">
      <div className="h-full rounded-full bg-[#22C3EE] transition-[width] duration-300" style={{ width: `${Math.max(2, Math.min(100, frac * 100))}%` }} />
    </div>
  );
}

function KV({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 text-[15px] leading-5">
      <span className="text-[#6B6B6B]">{k}</span>
      <span className={cn("text-right", accent ? "text-[#0E7C8C]" : "text-black")}>{v}</span>
    </div>
  );
}

function Back({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex items-center justify-between px-4 pt-1.5 pb-1">
      <button type="button" onClick={onClick} aria-label="Back" className="flex size-11 items-center justify-center rounded-full bg-[#F3F3F3] text-black">
        <Icon name="left" size={22} sw={2} />
      </button>
      <span className="flex size-11 items-center justify-center rounded-full bg-[#F3F3F3] text-black">
        <Icon name="more" size={22} sw={2} />
      </span>
    </div>
  );
}

const DRIVER_TABS: [string, string, Screen][] = [
  ["Charge", "home", "home"],
  ["Activity", "list", "activity"],
  ["Wallet", "wallet", "wallet"],
  ["Account", "user", "account"],
];
const BIZ_TABS: [string, string, Screen][] = [
  ["Today", "home", "today"],
  ["Chargers", "zap", "fleet"],
  ["Alerts", "bell", "alerts"],
  ["Account", "user", "account"],
];

/* ---------- the simulator ---------- */

export function Simulator({ className }: { className?: string }) {
  const [screen, setScreen] = useState<Screen>("home");
  const [sel, setSel] = useState(0);
  const [pct, setPct] = useState(START);
  const [blocked, setBlocked] = useState(false);
  const [scale, setScale] = useState(282 / W);
  const frame = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const c = metacharge.chargers[sel];
  const kwh = (pct - START) * KWH_PER_PCT;
  const cost = kwh * c.price;
  const mins = Math.round((pct - START) * 0.9);
  const charging = screen === "live" && pct < GOAL;
  const business = screen === "today" || screen === "fleet" || screen === "alerts";

  // Fit the 393 pt screen into the frame, whatever its width.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A live session: the battery climbs to the driver's goal, then stops by itself.
  useEffect(() => {
    if (!charging) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => setPct((p) => (reduce ? GOAL : Math.min(GOAL, p + 1))), 160);
    return () => clearInterval(id);
  }, [charging]);

  const go = (s: Screen) => {
    setScreen(s);
    bodyRef.current?.scrollTo({ top: 0 });
  };
  const openCharger = (i: number) => {
    setSel(i);
    setPct(START);
    go("charger");
  };

  const tabs = business ? BIZ_TABS : DRIVER_TABS;
  const activeTab =
    screen === "charger" || screen === "live" || screen === "done" ? "home" : screen;

  let body: ReactNode;
  switch (screen) {
    case "home":
      body = (
        <>
          <Header title="Charge" sub="Good evening" right={<IconCircle name="user" tone="bg-[#E8E8E8] text-[#6B6B6B]" d={48} />} />
          <div className="flex flex-col gap-4 p-4">
            <div className="flex items-center gap-2.5 rounded-[16px] bg-[#F3F3F3] p-4 text-[15px] text-[#A6A6A6]">
              <Icon name="search" size={20} sw={2} className="text-[#6B6B6B]" />
              Find a charger near you
            </div>
            <div className="flex gap-2">
              {["All 3", "Fast DC", "Free now"].map((t, i) => (
                <span key={t} className={cn("rounded-[22px] px-4 py-3 text-[15px] leading-5 font-medium", i === 0 ? "bg-black text-white" : "bg-[#F3F3F3] text-black")}>
                  {t}
                </span>
              ))}
            </div>
            <Section title="Near you" link="Map" />
            {metacharge.chargers.map((ch, i) => (
              <Card key={ch.id} onClick={() => openCharger(i)} label={`Open ${ch.name}`}>
                <span className="flex items-start gap-2">
                  <span className="flex-1 text-[17px] leading-[22px] font-semibold tracking-[-0.2px] text-black">{ch.name}</span>
                  <Tag tone={ch.tone}>{ch.tag}</Tag>
                </span>
                <span className="text-[15px] leading-5 text-[#6B6B6B]">{ch.plug} · {ch.where}</span>
                <span className="text-[15px] leading-5 text-black">{money(ch.price)} per kWh now</span>
              </Card>
            ))}
          </div>
        </>
      );
      break;

    case "charger": {
      const off = c.tone === "off";
      const busy = c.tone === "use";
      body = (
        <>
          <Back onClick={() => go("home")} />
          <div className="flex flex-col gap-3.5 px-4 pt-2 pb-4">
            <div className="flex items-start gap-2">
              <div className="flex-1">
                <p className="text-[20px] leading-[26px] font-semibold tracking-[-0.3px] text-black">{c.name}</p>
                <p className="text-[14px] leading-5 text-[#6B6B6B]">{c.id} · {c.plug}</p>
              </div>
              <Tag tone={c.tone}>{c.tag}</Tag>
            </div>
            {off && (
              <Card className="flex-row items-start gap-3 bg-[#FDECEC] p-3.5">
                <IconCircle name="wifioff" tone="bg-white text-[#D93B3B]" />
                <span className="flex-1">
                  <span className="block text-[16px] font-medium text-black">This charger is offline</span>
                  <span className="block text-[14px] leading-5 text-[#6B6B6B]">The owner has been told. You have not been charged.</span>
                </span>
              </Card>
            )}
            <Card className="gap-2.5">
              <KV k="Price now" v={`${money(c.price)} / kWh`} accent />
              <KV k="Hold on your wallet" v={money(3000)} />
              <KV k="Taken at the end" v="Only what you use" />
            </Card>
            <Section title="Plug, tap, go" />
            <Card className="gap-3">
              {[
                ["plug", `Plug in the ${c.plug.split(" ·")[0]} cable`],
                ["zap", "Tap Start charging"],
                ["check", "Watch it live, stop any time"],
              ].map(([ic, t], i) => (
                <span key={t} className="flex items-center gap-3 text-[15px] text-black">
                  <IconCircle name={ic} tone="bg-white text-black" d={36} />
                  <span className="flex-1">{i + 1}. {t}</span>
                </span>
              ))}
            </Card>
            <div className="flex rounded-[22px] bg-[#F3F3F3] p-[3px]">
              {["Wallet", "RFID card"].map((t, i) => (
                <span key={t} className={cn("flex-1 rounded-[19px] px-3.5 py-[9px] text-center text-[15px] font-medium", i === 0 ? "bg-white text-black shadow-[0_1px_3px_rgba(0,0,0,0.1)]" : "text-[#6B6B6B]")}>
                  {t}
                </span>
              ))}
            </div>
            {busy ? (
              <Btn kind="grey" icon="bell">Tell me when it is free</Btn>
            ) : (
              <Btn onClick={() => go("live")} disabled={off} icon="zap">
                Start charging
              </Btn>
            )}
          </div>
        </>
      );
      break;
    }

    case "live":
      body = (
        <>
          <Header title={charging ? "Charging" : "Charging stopped"} sub={`${c.name} · ${c.id}`} />
          <div className="flex flex-col gap-4 p-4">
            <div>
              <p className="text-[56px] leading-[60px] font-semibold tracking-[-1.5px] text-[#0E7C8C] tabular-nums">{pct}%</p>
              <p className="text-[14px] leading-5 text-[#6B6B6B]">
                {charging ? `Stops at ${GOAL}% · about ${Math.round((GOAL - pct) * 0.9)} min left` : `Stopped at your ${GOAL}% goal`}
              </p>
            </div>
            <Progress frac={pct / 100} />
            <div className="grid grid-cols-2 gap-2.5">
              {[
                ["Power", charging ? "38.4 kW" : "0 kW"],
                ["Energy", `${kwh.toFixed(1)} kWh`],
                ["Time", `${mins} min`],
                ["Cost so far", money(cost)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[16px] bg-[#F3F3F3] px-4 py-3.5">
                  <p className="text-[14px] text-[#6B6B6B]">{k}</p>
                  <p className="text-[20px] leading-[26px] font-semibold tracking-[-0.3px] text-black tabular-nums">{v}</p>
                </div>
              ))}
            </div>
            <Card className="flex-row items-start gap-3 bg-[#E3F6FD] p-3.5">
              <IconCircle name="info" tone="bg-white text-[#0E7C8C]" />
              <span className="flex-1 text-[14px] leading-5 text-[#3F3F46]">You can close the app. We will tell you when your car is ready, and the charger lights match what you see here.</span>
            </Card>
            {charging ? (
              <Btn onClick={() => go("done")}>Stop charging</Btn>
            ) : (
              <Btn onClick={() => go("done")} icon="check">See receipt</Btn>
            )}
          </div>
        </>
      );
      break;

    case "done":
      body = (
        <>
          <Header title="All done" sub={`${c.name} · receipt sent`} />
          <div className="flex flex-col gap-4 p-4">
            <span className="flex size-16 items-center justify-center rounded-full bg-[#E7F6EC] text-[#2A9D55]">
              <Icon name="check" size={30} sw={2.4} />
            </span>
            <div>
              <p className="text-[26px] leading-8 font-semibold tracking-[-0.5px] text-[#0E7C8C] tabular-nums">{money(cost)}</p>
              <p className="text-[14px] leading-5 text-[#6B6B6B]">paid for {kwh.toFixed(1)} kWh in {mins} min</p>
            </div>
            <Card className="gap-2.5">
              <KV k="Energy" v={`${kwh.toFixed(1)} kWh`} />
              <KV k="Price" v={`${money(c.price)} / kWh`} />
              <KV k="Hold released" v={money(Math.max(0, 3000 - cost))} />
              <KV k="Paid from" v="Wallet" />
            </Card>
            <p className="text-center text-[13px] leading-5 text-[#6B6B6B]">Only the actual cost was taken from your hold. The rest is back in your wallet.</p>
            <Btn onClick={() => go("home")}>Done</Btn>
            <Btn kind="white">Report a problem</Btn>
          </div>
        </>
      );
      break;

    case "activity":
      body = (
        <>
          <Header title="Activity" sub="Your charging sessions" />
          <div className="flex flex-col p-4 pt-2">
            <Row icon="zap" tone="bg-[#E3F6FD] text-[#0E7C8C]" title="Kallady Fast Charger" sub="Sat 13 Dec · 22.8 kWh" right="LKR 2,097.60" />
            <Row icon="zap" tone="bg-[#E3F6FD] text-[#0E7C8C]" title="Trinco Road" sub="Thu 11 Dec · 14.1 kWh" right="LKR 987.00" />
            <Row icon="card" title="RFID card •• 4471" sub="Tue 9 Dec · 18.0 kWh" right="LKR 1,656.00" />
            <Row icon="wallet" title="Wallet top-up" sub="Mon 8 Dec · PayHere" right="+ LKR 5,000.00" />
            <Row icon="msg" title="Complaint answered" sub="Charger stopped at 60%" right="Closed" />
          </div>
        </>
      );
      break;

    case "wallet":
      body = (
        <>
          <Header title="Wallet" />
          <div className="flex flex-col gap-4 p-4">
            <Card className="gap-3">
              <span>
                <span className="block text-[26px] leading-8 font-semibold tracking-[-0.5px] text-[#0E7C8C]">LKR 4,250.00</span>
                <span className="block text-[14px] text-[#6B6B6B]">Available · nothing on hold</span>
              </span>
              <span className="flex gap-2">
                <Btn small>Top up</Btn>
                <Btn small kind="white">History</Btn>
              </span>
            </Card>
            <Section title="RFID cards" />
            <Card className="gap-2">
              <span className="flex items-center gap-2">
                <span className="flex-1 text-[17px] font-semibold text-black">Card •• 4471</span>
                <Tag tone={blocked ? "off" : "free"}>{blocked ? "Blocked" : "Active"}</Tag>
              </span>
              <span className="text-[14px] leading-5 text-[#6B6B6B]">Last used Sat 18:42 · limit LKR 5,000 a day</span>
              <span className="pt-1">
                <Btn small kind={blocked ? "grey" : "black"} onClick={() => setBlocked((b) => !b)}>
                  {blocked ? "Unblock card" : "Block this card"}
                </Btn>
              </span>
            </Card>
            <p className="text-[13px] leading-5 text-[#6B6B6B]">You get an alert every time a card is used. Blocking works at once, on every charger.</p>
          </div>
        </>
      );
      break;

    case "account":
      body = (
        <>
          <Header title="Ayesha Fernando" sub="Member since Dec 2026" right={<IconCircle name="user" tone="bg-[#E8E8E8] text-[#6B6B6B]" d={64} />} />
          <div className="flex flex-col gap-2 px-4 pt-3 pb-4">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                ["car", "My car"],
                ["star", "Perks"],
                ["info", "Help"],
              ].map(([ic, t]) => (
                <span key={t} className="flex flex-col items-center gap-1.5 rounded-[16px] bg-[#F3F3F3] px-2 py-4 text-[14px] text-black">
                  <Icon name={ic} size={22} />
                  {t}
                </span>
              ))}
            </div>
            <Card className="mt-1 flex-row items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#E3F6FD] text-[15px] font-medium text-[#0E7C8C]">BC</span>
              <span className="flex-1">
                <span className="block text-[17px] font-semibold text-black">Batticaloa Charging</span>
                <span className="block text-[14px] text-[#6B6B6B]">Your business · 3 chargers</span>
              </span>
              <Btn small onClick={() => go("today")}>Switch</Btn>
            </Card>
            <Row icon="car" title="My car" sub="BYD Atto 3 · CCS2" />
            <Row icon="globe" title="Language" sub="English, Sinhala or Tamil" right="English" />
            <Row icon="bell" title="Notifications" sub="Charging updates" />
            <Row icon="shield" title="Privacy and security" />
          </div>
        </>
      );
      break;

    case "today": {
      const hours: [string, number, number][] = [["06", 6, 0], ["08", 10, 0], ["10", 14, 0], ["12", 12, 0], ["14", 9, 0], ["16", 16, 0], ["18", 8, 14], ["Now", 0, 26]];
      body = (
        <>
          <Header title="Today" sub="Batticaloa Charging · Sat 13 Dec" right={<span className="flex size-12 items-center justify-center rounded-full bg-[#E3F6FD] text-[15px] font-medium text-[#0E7C8C]">BC</span>} />
          <div className="flex flex-col gap-4 px-4 pt-3.5 pb-4">
            <div>
              <p className="text-[26px] leading-8 font-semibold tracking-[-0.5px] text-[#0E7C8C]">LKR 18,240.00</p>
              <p className="text-[14px] text-[#6B6B6B]">earned today · 6 charges · 142 kWh</p>
            </div>
            <div className="flex h-[130px] items-end gap-2 border-b border-[#E5E5E5] pb-0">
              {hours.map(([h, day, peak]) => (
                <div key={h} className="flex flex-1 flex-col items-center justify-end">
                  {peak > 0 && <div className={cn("w-full rounded-t-[3px] bg-[#F5B83D]", h !== "Now" && "opacity-45")} style={{ height: peak * 4 }} />}
                  {day > 0 && <div className={cn("w-full bg-[#22C3EE] opacity-45", peak === 0 && "rounded-t-[3px]")} style={{ height: day * 4 }} />}
                </div>
              ))}
            </div>
            <div className="-mt-2 flex gap-2">
              {hours.map(([h]) => (
                <span key={h} className={cn("flex-1 text-center text-[11px]", h === "Now" ? "font-medium text-black" : "text-[#A6A6A6]")}>{h}</span>
              ))}
            </div>
            <div className="flex gap-4 text-[12px] text-[#6B6B6B]">
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#22C3EE]" />Day rate</span>
              <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#F5B83D]" />Peak rate, after 18:30</span>
            </div>
            <Section title="Needs you" link="2 alerts" />
            <div>
              <Row icon="thermo" tone="bg-[#FFF3D6] text-[#D99A0B]" title="Charger 1 is running hot" sub="Power cut to 30 kW until it cools" right="19:32" />
              <Row icon="wifioff" tone="bg-[#FDECEC] text-[#D93B3B]" title="Pasikudah is offline" sub="A ticket is with the technician" right="14:20" />
            </div>
          </div>
        </>
      );
      break;
    }

    case "fleet":
      body = (
        <>
          <Header title="Chargers" sub="3 chargers · 1 charging" />
          <div className="flex flex-col gap-3.5 px-4 pt-3.5 pb-4">
            <Card className="gap-1">
              <span className="flex items-start gap-2">
                <span className="flex-1 text-[17px] font-semibold text-black">Kallady Fast Charger</span>
                <Tag tone="live">In use</Tag>
              </span>
              <span className="text-[15px] text-[#6B6B6B]">BTC-01 · CCS2 · 40 kW DC</span>
              <span className="text-[15px] text-black">Charging · 38.4 kW · card •• 4471</span>
              <span className="flex flex-col gap-2 pt-2">
                <Progress frac={0.64} />
                <span className="flex justify-between text-[14px] text-[#6B6B6B]"><span>18.2 kWh · LKR 1,674 so far</span><span>64%</span></span>
              </span>
            </Card>
            <Card>
              <span className="flex items-start gap-2"><span className="flex-1 text-[17px] font-semibold text-black">Trinco Road</span><Tag tone="free">Free</Tag></span>
              <span className="text-[15px] text-[#6B6B6B]">BTC-02 · Type 2 · 22 kW AC</span>
              <span className="text-[15px] text-black">Ready for the next driver</span>
            </Card>
            <Card>
              <span className="flex items-start gap-2"><span className="flex-1 text-[17px] font-semibold text-black">Pasikudah Beach</span><Tag tone="off">Offline</Tag></span>
              <span className="text-[15px] text-[#6B6B6B]">PSK-01 · CCS2 · 60 kW DC</span>
              <span className="text-[15px] text-black">No signal since 14:20</span>
            </Card>
            <div className="grid grid-cols-3 gap-2.5">
              {["Reset", "Unlock cable", "Pause"].map((t) => (
                <span key={t} className="rounded-[16px] bg-[#F3F3F3] px-1.5 py-3.5 text-center text-[14px] text-black">{t}</span>
              ))}
            </div>
            <p className="text-center text-[13px] text-[#6B6B6B]">Each action asks for a reason and is saved in the log.</p>
          </div>
        </>
      );
      break;

    case "alerts":
      body = (
        <>
          <Header title="Alerts" sub="2 open" />
          <div className="flex flex-col gap-3.5 px-4 pt-3.5 pb-4">
            {[
              ["thermo", "bg-[#FFF3D6] text-[#D99A0B]", "Charger 1 is running hot", "Power cut to 30 kW until it cools below 60 °C.", "19:32"],
              ["wifioff", "bg-[#FDECEC] text-[#D93B3B]", "Pasikudah is offline", "No signal since 14:20. A ticket is open.", "14:20"],
            ].map(([ic, tone, t, s, time]) => (
              <Card key={t} className="gap-2.5">
                <span className="flex items-start gap-3">
                  <IconCircle name={ic} tone={tone} />
                  <span className="flex-1">
                    <span className="flex gap-2"><span className="flex-1 text-[16px] font-medium text-black">{t}</span><span className="text-[14px] text-[#6B6B6B]">{time}</span></span>
                    <span className="block text-[14px] leading-5 text-[#6B6B6B]">{s}</span>
                  </span>
                </span>
                <span className="flex gap-2 pl-[52px]">
                  <Btn small kind="white">Snooze</Btn>
                  <Btn small>Open</Btn>
                </span>
              </Card>
            ))}
            <p className="text-center text-[13px] text-[#6B6B6B]">Alerts also go out by SMS to the people in your alert rules.</p>
          </div>
        </>
      );
      break;
  }

  return (
    <div className={cn("flex flex-col rounded-xl border border-line bg-surface p-4 md:p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold">
          <Play size={12} className="text-brand" />
          {metacharge.app} <span className="font-normal text-fg-3">›</span> {metacharge.device}
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-line px-2 py-px text-[11px] text-fg-2">
          <span className="size-1.5 rounded-full bg-warning" aria-hidden />
          {metacharge.status}
        </span>
      </div>

      <div className="my-5 flex flex-1 items-center justify-center">
        <div className="w-full max-w-[300px] rounded-[48px] bg-bezel p-[9px] shadow-float">
          <div
            ref={frame}
            role="group"
            aria-label="MetaCharge app demo with sample data"
            className="relative overflow-hidden rounded-[40px] bg-white"
            style={{ aspectRatio: `${W} / ${H}` }}
          >
            <div className="absolute top-0 left-0 flex flex-col bg-white font-sans text-black" style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}>
              {/* status bar and Dynamic Island */}
              <div className="relative flex items-center pt-[14px] pr-[26px] pb-2 pl-[30px]">
                <span className="text-[16px] leading-5 font-semibold tracking-[-0.2px]">9:41</span>
                <span className="absolute top-[11px] left-1/2 h-[37px] w-[126px] -translate-x-1/2 rounded-full bg-black" aria-hidden />
                <span className="ml-auto flex items-center gap-1.5" aria-hidden>
                  <span className="flex items-end gap-[1.5px]">
                    {[4, 6, 8, 10].map((h) => <span key={h} className="w-[3px] rounded-[1px] bg-black" style={{ height: h }} />)}
                  </span>
                  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="black" strokeWidth="2.2" strokeLinecap="round"><path d="M1.5 4.5a9.5 9.5 0 0 1 13 0M4 7.3a6 6 0 0 1 8 0M7 10.2a1.6 1.6 0 0 1 2 0" /></svg>
                  <span className="flex h-[11px] w-[22px] items-center rounded-[3px] border-[1.6px] border-black p-[1.5px]"><span className="h-full w-[70%] rounded-[1px] bg-black" /></span>
                </span>
              </div>

              <div ref={bodyRef} data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none]">
                {body}
              </div>

              {/* tab bar */}
              <div className="bg-white">
                <div className="flex border-t border-[#E5E5E5] px-2 pt-2.5 pb-1">
                  {tabs.map(([label, icon, target]) => {
                    const on = activeTab === target;
                    return (
                      <button key={label} type="button" onClick={() => go(target)} aria-current={on ? "page" : undefined} className={cn("relative flex flex-1 flex-col items-center gap-1 text-[12px]", on ? "text-black" : "text-[#A6A6A6]")}>
                        <span className="relative">
                          <Icon name={icon} size={24} sw={on ? 2 : 1.75} />
                          {business && label === "Alerts" && (
                            <span className="absolute -top-[5px] left-[15px] flex h-[18px] items-center rounded-full bg-[#D93B3B] px-1.5 text-[12px] font-medium text-white">2</span>
                          )}
                        </span>
                        {label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-center pt-3.5 pb-2" aria-hidden>
                  <span className="h-[5px] w-[134px] rounded-full bg-black" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center font-mono text-[11px] text-fg-3">Tap through it · sample data · driver and owner views</p>
    </div>
  );
}
