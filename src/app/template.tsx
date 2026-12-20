import type { ReactNode } from "react";

/** Wraps every page so it fades in when you move to it (see .page-in in globals.css). */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in flex flex-col">{children}</div>;
}
