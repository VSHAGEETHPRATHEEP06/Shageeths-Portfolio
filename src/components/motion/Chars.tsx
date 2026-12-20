import { Fragment, type CSSProperties } from "react";
import { cn } from "../ui";

/**
 * Splits text into letters that rise into place, either when the page loads (`on="load"`) or
 * when the nearest [data-reveal] parent scrolls into view (`on="reveal"`). Pure CSS, so it also
 * works before JavaScript loads; screen readers get the plain text.
 */
export function Chars({
  text,
  on = "reveal",
  delay = 0,
  step,
  className,
}: {
  text: string;
  on?: "load" | "reveal";
  delay?: number;
  step?: number;
  className?: string;
}) {
  let i = 0;
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden
        className={cn(on === "load" ? "chars-load" : "chars-reveal", className)}
        style={{ "--d": `${delay}ms`, ...(step ? { "--step": `${step}ms` } : {}) } as CSSProperties}
      >
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="chars-word">
              {[...w].map((c, ci) => (
                <span key={ci} className="char" style={{ "--i": i++ } as CSSProperties}>
                  {c}
                </span>
              ))}
            </span>
            {wi < words.length - 1 && " "}
          </Fragment>
        ))}
      </span>
    </>
  );
}
