import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";
import { siteSchema } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  openGraph: {
    type: "profile",
    firstName: site.first,
    lastName: site.last,
    username: site.github.handle,
    title: `${site.name} · ${site.role}`,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: `${site.name} · ${site.role}`, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  appleWebApp: { capable: true, title: site.shortName, statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
  colorScheme: "dark",
};

// Runs before first paint: scroll-reveal styles apply only when JavaScript is on.
const revealScript = `document.documentElement.classList.add('js-reveal')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        <JsonLd data={siteSchema()} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <div className="page-grid pointer-events-none fixed inset-0 -z-10 mx-auto max-w-[1440px]" aria-hidden />
        <Header />
        <div className="relative mx-auto flex min-h-dvh max-w-[1440px] flex-col">
          <main id="main" className="flex flex-col">
            {children}
          </main>
          <Footer />
        </div>
        <Reveal />
        <SmoothScroll />
      </body>
    </html>
  );
}
