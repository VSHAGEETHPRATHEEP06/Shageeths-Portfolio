import mark from "@/assets/brand/metasyntax-mark.png";

/*
 * Company logos, rendered with a transparent background from MetaSyntax's own vector logo files.
 * The site is dark, so it uses the M mark and a copy of the full logo with the wordmark in white.
 * The original (navy wordmark) is for search engines, which show logos on white; it lives in
 * public/ so they get a stable URL for it.
 */
export const brand = {
  metasyntax: {
    name: "MetaSyntax",
    mark,
    /** Full logo with a white wordmark, for the dark site. */
    logoOnDark: { src: "/brand/metasyntax-logo-white.png", width: 1200, height: 715 },
    /** The original full logo (navy wordmark), for structured data. */
    logo: { src: "/brand/metasyntax-logo.png", width: 1200, height: 715 },
  },
} as const;

export type Brand = keyof typeof brand;
