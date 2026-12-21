import Image from "next/image";
import { shots, type Shot } from "@/content/media";
import { BrowserFrame, Caption, PhoneFrame, TabletFrame } from "./Frames";
import { Parallax } from "./motion/Parallax";
import { PinScroll } from "./motion/PinScroll";
import { ScrollShot } from "./motion/ScrollShot";
import { TestReport } from "./Research";

/*
 * The pictures on each project page. Websites are held still once fully on screen while their
 * pages scroll inside the browser and phone; other tall screens scroll as they pass, and the
 * phones float over them at a different speed.
 */

const DESKTOP_SIZES = "(min-width: 1440px) 1180px, (min-width: 768px) 84vw, 100vw";
const PHONE_SIZES = "(min-width: 768px) 300px, 34vw";

/**
 * A website: the desktop page in a browser window, the phone page in front of it. The block is
 * sized to fit one screen below the header, then pinned while both pages scroll inside their frames.
 * With Reduce Motion nothing is pinned; the frames scroll by hand instead.
 */
function Site({ url, desktop, phone, label, note }: { url: string; desktop: Shot; phone: Shot; label: string; note: string }) {
  return (
    <PinScroll>
      <figure className="flex w-full max-w-[calc((100svh-200px)*1.6)] flex-col gap-5">
        <div className="relative pr-[12%] pb-[14%] md:pr-[16%] md:pb-[10%]">
          <div data-reveal="clip" suppressHydrationWarning>
            <BrowserFrame url={url}>
              <div className="relative aspect-[16/10] overflow-hidden motion-reduce:overflow-y-auto">
                <div data-pin-page className="will-change-transform">
                  <Image src={desktop.src} alt={desktop.alt} sizes={DESKTOP_SIZES} placeholder="blur" className="block h-auto w-full" />
                </div>
              </div>
            </BrowserFrame>
          </div>
          <div data-pin-drift className="absolute right-0 bottom-0 w-[34%] max-w-[300px] md:w-[24%]">
            <div data-reveal="scale" suppressHydrationWarning className="[--d:450ms]">
              <PhoneFrame>
                <div className="relative aspect-[390/844] overflow-hidden motion-reduce:overflow-y-auto">
                  <div data-pin-page className="will-change-transform">
                    <Image src={phone.src} alt={phone.alt} sizes={PHONE_SIZES} placeholder="blur" className="block h-auto w-full" />
                  </div>
                </div>
              </PhoneFrame>
            </div>
          </div>
        </div>
        <figcaption data-reveal suppressHydrationWarning>
          <Caption label={label}>{note}</Caption>
        </figcaption>
      </figure>
    </PinScroll>
  );
}

function SplashPlayPos() {
  const { sell, rooms } = shots.splashplay;
  return (
    <figure className="flex flex-col gap-5">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-start md:gap-8">
        <Parallax y={-30}>
          <div data-reveal="clip" suppressHydrationWarning>
            <TabletFrame>
              <Image src={sell.src} alt={sell.alt} sizes="(min-width: 768px) 46vw, 100vw" placeholder="blur" className="block h-auto w-full" />
            </TabletFrame>
          </div>
        </Parallax>
        <Parallax y={50} className="md:mt-24">
          <div data-reveal="clip" suppressHydrationWarning className="[--d:200ms]">
            <TabletFrame>
              <Image src={rooms.src} alt={rooms.alt} sizes="(min-width: 768px) 42vw, 100vw" placeholder="blur" className="block h-auto w-full" />
            </TabletFrame>
          </div>
        </Parallax>
      </div>
      <figcaption data-reveal suppressHydrationWarning>
        <Caption label="Point of sale">Taking an order, and the rooms calendar. Screens from the automated test run, with test data.</Caption>
      </figcaption>
    </figure>
  );
}

function TruckEta() {
  const { grafana, trace } = shots.trucketa;
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <figure className="flex flex-col gap-5">
        <div data-reveal="clip" suppressHydrationWarning>
          <BrowserFrame url="localhost:3000 · Grafana · TruckETA">
            <ScrollShot className="aspect-[16/10]">
              <Image src={grafana.src} alt={grafana.alt} sizes={DESKTOP_SIZES} placeholder="blur" className="block h-auto w-full" />
            </ScrollShot>
          </BrowserFrame>
        </div>
        <figcaption data-reveal suppressHydrationWarning>
          <Caption label="Grafana">Fixes in and updates out, latency, Kafka lag and service health during a local run. From the repository&apos;s docs.</Caption>
        </figcaption>
      </figure>
      <figure className="flex flex-col gap-5 md:ml-[18%]">
        <Parallax y={40}>
          <div data-reveal="clip" suppressHydrationWarning>
            <BrowserFrame url="localhost:3000 · Grafana · Tempo">
              <Image src={trace.src} alt={trace.alt} sizes="(min-width: 768px) 70vw, 100vw" placeholder="blur" className="block h-auto w-full" />
            </BrowserFrame>
          </div>
        </Parallax>
        <figcaption data-reveal suppressHydrationWarning>
          <Caption label="Tempo">One GPS fix followed through all five services, from the simulator to the live map.</Caption>
        </figcaption>
      </figure>
    </div>
  );
}

function Traces() {
  const { mcc, leakage } = shots.traces;
  const figures: [Shot, string, string, number][] = [
    [mcc, "Fig. 2", "Detection quality (MCC) as the share of attackers grows, against four published baselines.", -20],
    [leakage, "Fig. 3", "Information leakage. Reduced, not eliminated: what remains is a timing side channel that encryption does not close.", 40],
  ];
  return (
    <div className="flex flex-col gap-16">
      <div className="grid gap-12 md:grid-cols-2 md:gap-8">
        {figures.map(([s, label, note, y], n) => (
          <figure key={label} className="flex flex-col gap-5">
            <Parallax y={y}>
              <div
                data-reveal="clip"
                suppressHydrationWarning
                style={{ ["--d" as string]: `${n * 200}ms` }}
                className="overflow-hidden rounded-[22px] bg-white p-3 shadow-float md:p-5"
              >
                <Image src={s.src} alt={s.alt} sizes="(min-width: 768px) 44vw, 100vw" placeholder="blur" className="block h-auto w-full" />
              </div>
            </Parallax>
            <figcaption data-reveal suppressHydrationWarning>
              <Caption label={label}>{note}</Caption>
            </figcaption>
          </figure>
        ))}
      </div>
      <div data-reveal suppressHydrationWarning>
        <TestReport />
      </div>
    </div>
  );
}

/** A desktop screen exported from Figma. Its corners are already rounded, so the frame only follows them. */
function Screen({ shot, sizes }: { shot: Shot; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-[1.55%/2.1%] shadow-float ring-1 ring-white/10">
      <Image src={shot.src} alt={shot.alt} sizes={sizes} placeholder="blur" className="block h-auto w-full" />
    </div>
  );
}

/** Hindu College LMS: frames from the Figma file. The principal's dashboard, three phones, then two more portals. */
function HinduCollege() {
  const { dashboard, admin, classes, classPhone, bulkPhone, resultsPhone } = shots.hinducollege;
  const phones: [Shot, string, string, number, number][] = [
    [classPhone, "Teacher", "My class", 1262, 40],
    [bulkPhone, "Principal", "Bulk move", 1116, -10],
    [resultsPhone, "Student", "Results", 844, 60],
  ];
  return (
    <div className="flex flex-col gap-20 md:gap-28">
      <figure className="flex flex-col gap-5">
        <div data-reveal="clip" suppressHydrationWarning>
          <Screen shot={dashboard} sizes={DESKTOP_SIZES} />
        </div>
        <figcaption data-reveal suppressHydrationWarning>
          <Caption label="Principal">
            The dashboard, in English with Tamil and Sinhala one tap away. Frames from the Figma file; names and numbers are sample data.
          </Caption>
        </figcaption>
      </figure>

      <ol className="grid grid-cols-3 gap-3 md:gap-8 xl:gap-12">
        {phones.map(([s, role, label, h, y], i) => (
          <li
            key={role}
            data-reveal="scale"
            suppressHydrationWarning
            style={{ ["--d" as string]: `${i * 140}ms` }}
            className="flex flex-col items-center gap-4"
          >
            <Parallax y={y} className="w-full max-w-[300px]">
              <PhoneFrame>
                {h > 844 ? (
                  <ScrollShot className="aspect-[390/844]">
                    <Image src={s.src} alt={s.alt} sizes={PHONE_SIZES} placeholder="blur" className="block h-auto w-full" />
                  </ScrollShot>
                ) : (
                  <Image src={s.src} alt={s.alt} sizes={PHONE_SIZES} placeholder="blur" className="block h-auto w-full" />
                )}
              </PhoneFrame>
            </Parallax>
            <span className="label text-center text-[9px] text-fg-2 md:text-[10px]">
              <span className="text-accent">{role}</span> {label}
            </span>
          </li>
        ))}
      </ol>

      <figure className="flex flex-col gap-5">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start md:gap-8">
          <Parallax y={-30}>
            <div data-reveal="clip" suppressHydrationWarning>
              <Screen shot={admin} sizes="(min-width: 768px) 44vw, 100vw" />
            </div>
          </Parallax>
          <Parallax y={50} className="md:mt-24">
            <div data-reveal="clip" suppressHydrationWarning className="[--d:200ms]">
              <Screen shot={classes} sizes="(min-width: 768px) 44vw, 100vw" />
            </div>
          </Parallax>
        </div>
        <figcaption data-reveal suppressHydrationWarning>
          <Caption label="Admin and teacher">The admin&apos;s system overview, and a teacher&apos;s classes in the dark theme. Offline entries sync when the connection returns.</Caption>
        </figcaption>
      </figure>
    </div>
  );
}

/** MetaCharge: three app screens in the order a driver sees them. */
export function MetaChargeFlow() {
  const { home, charger, live } = shots.metacharge;
  const steps: [Shot, string, number][] = [
    [home, "Find a charger", 40],
    [charger, "Check the price", -10],
    [live, "Watch it charge", 60],
  ];
  return (
    <ol className="grid grid-cols-3 gap-3 md:gap-8 xl:gap-12">
      {steps.map(([s, label, y], i) => (
        <li
          key={label}
          data-reveal="scale"
          suppressHydrationWarning
          style={{ ["--d" as string]: `${i * 140}ms` }}
          className="flex flex-col items-center gap-4"
        >
          <Parallax y={y} className="w-full max-w-[300px]">
            <PhoneFrame>
              <Image src={s.src} alt={s.alt} sizes="(min-width: 768px) 300px, 30vw" placeholder="blur" className="block h-auto w-full" />
            </PhoneFrame>
          </Parallax>
          <span className="label text-center text-[9px] text-fg-2 md:text-[10px]">
            <span className="text-accent">0{i + 1}</span> {label}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** The pictures for one project, or null for MetaCharge, which has its own layout. */
export function Showcase({ slug }: { slug: string }) {
  switch (slug) {
    case "splashplay-villa":
      return (
        <div className="flex flex-col gap-20 md:gap-28">
          <Site
            url="splashplayvilla.com"
            desktop={shots.splashplay.desktop}
            phone={shots.splashplay.phone}
            label="Website"
            note="Home page on desktop and phone: stays, play and offers, booked online."
          />
          <SplashPlayPos />
        </div>
      );
    case "trucketa":
      return <TruckEta />;
    case "traces":
      return <Traces />;
    case "hindu-college-lms":
      return <HinduCollege />;
    case "medusa":
      return (
        <Site url="themedusa.lk" desktop={shots.medusa.desktop} phone={shots.medusa.phone} label="Live site" note="Captured on 21 December 2026, in English. Tamil and Sinhala are one tap away." />
      );
    case "metasyntax-io":
      return (
        <Site url="metasyntax.io" desktop={shots.metasyntax.desktop} phone={shots.metasyntax.phone} label="Live site" note="Captured on 21 December 2026." />
      );
    default:
      return null;
  }
}
