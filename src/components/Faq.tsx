import { faq } from "@/content/site";

/**
 * Short answers about me, at the end of the About section. The same text is FAQPage structured
 * data on the home page, so answer engines can quote it; closed rows are still in the HTML.
 */
export function Faq() {
  return (
    <div id="faq" className="flex scroll-mt-28 flex-col gap-5">
      <h3 className="label text-[10px] text-fg-3" data-reveal suppressHydrationWarning>
        Quick answers
      </h3>
      <div className="border-t border-line" data-reveal suppressHydrationWarning>
        {faq.map(([q, a], i) => (
          <details key={q} className="seq group border-b border-line" style={{ ["--k" as string]: i }}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-semibold tracking-[-0.02em] transition-colors hover:text-accent md:text-[20px] [&::-webkit-details-marker]:hidden">
              <span>{q}</span>
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-[15px] text-fg-2 transition-transform duration-300 group-open:rotate-45 group-open:border-accent group-open:text-accent"
              >
                +
              </span>
            </summary>
            <p className="max-w-[72ch] pb-6 text-[16px] leading-7 text-fg-2">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
