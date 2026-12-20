import mark from "@/assets/brand/metasyntax-mark.png";

/*
 * Company logos, rendered with a transparent background from MetaSyntax's own vector logo files.
 * The wordmark is navy, so on the dark site only the M mark is used; the full logo sits on white.
 * The full logo lives in public/ so search engines get a stable URL for it.
 */
export const brand = {
  metasyntax: {
    name: "MetaSyntax",
    mark,
    logo: { src: "/brand/metasyntax-logo.png", width: 1200, height: 715 },
  },
} as const;

export type Brand = keyof typeof brand;
