import type { StaticImageData } from "next/image";
import hcAdmin from "@/assets/work/hindu-college/admin-overview.webp";
import hcBulkPhone from "@/assets/work/hindu-college/principal-bulk-phone.webp";
import hcDashboard from "@/assets/work/hindu-college/principal-dashboard.webp";
import hcResultsPhone from "@/assets/work/hindu-college/student-results-phone.webp";
import hcClassPhone from "@/assets/work/hindu-college/teacher-class-phone.webp";
import hcClasses from "@/assets/work/hindu-college/teacher-classes.webp";
import mcCharger from "@/assets/work/metacharge/app-charger.webp";
import mcHome from "@/assets/work/metacharge/app-home.webp";
import mcLive from "@/assets/work/metacharge/app-live.webp";
import medusaDesktop from "@/assets/work/medusa/desktop.webp";
import medusaPhone from "@/assets/work/medusa/phone.webp";
import msxDesktop from "@/assets/work/metasyntax-io/desktop.webp";
import msxPhone from "@/assets/work/metasyntax-io/phone.webp";
import spvPosRooms from "@/assets/work/splashplay-villa/pos-rooms.webp";
import spvPosSell from "@/assets/work/splashplay-villa/pos-sell.webp";
import spvDesktop from "@/assets/work/splashplay-villa/web-desktop.webp";
import spvPhone from "@/assets/work/splashplay-villa/web-phone.webp";
import tracesLeak from "@/assets/work/traces/fig-leakage.webp";
import tracesMcc from "@/assets/work/traces/fig-mcc.webp";
import teGrafana from "@/assets/work/trucketa/grafana.webp";
import teTrace from "@/assets/work/trucketa/trace.webp";

/*
 * Real pictures of each project: screenshots of the live sites (captured 21 December 2026),
 * screens from the apps themselves, frames exported from the Hindu College LMS Figma file, the
 * TruckETA repository's own Grafana images and the TRACES paper's figures.
 */

export type Shot = { src: StaticImageData; alt: string };

export const shots = {
  metacharge: {
    home: { src: mcHome, alt: "MetaCharge app: chargers near you, with price and status" },
    charger: { src: mcCharger, alt: "MetaCharge app: a charger's page with the price and a Start charging button" },
    live: { src: mcLive, alt: "MetaCharge app: a live charging session at 70%" },
  },
  splashplay: {
    desktop: { src: spvDesktop, alt: "SplashPlay Villa website home page" },
    phone: { src: spvPhone, alt: "SplashPlay Villa website on a phone" },
    sell: { src: spvPosSell, alt: "SplashPlay POS: taking an order in the main restaurant" },
    rooms: { src: spvPosRooms, alt: "SplashPlay POS: the two-week rooms calendar" },
  },
  trucketa: {
    grafana: { src: teGrafana, alt: "TruckETA Grafana dashboard: fixes per second, latency, Kafka lag and services" },
    trace: { src: teTrace, alt: "One GPS fix traced through the five TruckETA services in Grafana Tempo" },
  },
  traces: {
    mcc: { src: tracesMcc, alt: "Chart: detection quality (MCC) against attack penetration, TRACES above four baselines" },
    leakage: { src: tracesLeak, alt: "Chart: information leakage against attack penetration, TRACES near zero" },
  },
  hinducollege: {
    dashboard: { src: hcDashboard, alt: "Hindu College LMS, principal's dashboard: attendance by month, students by stage, marks entry and announcements" },
    admin: { src: hcAdmin, alt: "Hindu College LMS, admin overview: accounts, sign-ins by role, system health and requests waiting" },
    classes: { src: hcClasses, alt: "Hindu College LMS in the dark theme: a teacher's five classes with attendance and term averages" },
    classPhone: { src: hcClassPhone, alt: "Hindu College LMS on a phone: a class teacher's view of class 10-A, with students who need attention" },
    bulkPhone: { src: hcBulkPhone, alt: "Hindu College LMS on a phone: the principal moving 12 selected students to another class" },
    resultsPhone: { src: hcResultsPhone, alt: "Hindu College LMS on a phone, dark theme: a student's term results by subject" },
  },
  medusa: {
    desktop: { src: medusaDesktop, alt: "MEDUSA website home page" },
    phone: { src: medusaPhone, alt: "MEDUSA website on a phone" },
  },
  metasyntax: {
    desktop: { src: msxDesktop, alt: "metasyntax.io home page" },
    phone: { src: msxPhone, alt: "metasyntax.io on a phone" },
  },
} satisfies Record<string, Record<string, Shot>>;

/** How a picture fills a card: cropped from the top, or whole on a background. */
export type CardShot = Shot & { fit: "top" | "contain"; bg?: string };

/** Pictures for the work list. `tall`: the floating card (250 x 320). `wide`: the card above the list on smaller screens. */
export const cards: Record<string, { tall: CardShot; wide: CardShot }> = {
  metacharge: {
    tall: { ...shots.metacharge.live, fit: "top" },
    wide: { ...shots.metacharge.live, fit: "contain", bg: "radial-gradient(closest-side, rgba(14,124,140,0.6), #111 90%)" },
  },
  "splashplay-villa": {
    tall: { ...shots.splashplay.phone, fit: "top" },
    wide: { ...shots.splashplay.desktop, fit: "top" },
  },
  trucketa: {
    tall: { ...shots.trucketa.grafana, fit: "top" },
    wide: { ...shots.trucketa.grafana, fit: "top" },
  },
  traces: {
    tall: { ...shots.traces.mcc, fit: "contain", bg: "#ffffff" },
    wide: { ...shots.traces.mcc, fit: "contain", bg: "#ffffff" },
  },
  medusa: {
    tall: { ...shots.medusa.phone, fit: "top" },
    wide: { ...shots.medusa.desktop, fit: "top" },
  },
  "hindu-college-lms": {
    tall: { ...shots.hinducollege.dashboard, fit: "top" },
    wide: { ...shots.hinducollege.dashboard, fit: "top" },
  },
  "metasyntax-io": {
    tall: { ...shots.metasyntax.phone, fit: "top" },
    wide: { ...shots.metasyntax.desktop, fit: "top" },
  },
};
