/*
 * Sizes a big .display heading (Inter 800, -0.055em tracking) so its longest word fits its
 * container on one line, at any screen width. The widths below are each character's advance in
 * em, tracking included, measured in the browser. Kerning only makes real words narrower, and
 * 6% is kept spare. The heading's parent needs `@container` for the cqi unit to work.
 */
const EM: Record<string, number> = {
  A: 0.729, B: 0.61, C: 0.689, D: 0.667, E: 0.555, F: 0.531, G: 0.697, H: 0.693, I: 0.231, J: 0.535,
  K: 0.683, L: 0.51, M: 0.888, N: 0.711, O: 0.718, P: 0.597, Q: 0.727, R: 0.607, S: 0.605, T: 0.622,
  U: 0.672, V: 0.729, W: 1.024, X: 0.706, Y: 0.697, Z: 0.624,
  a: 0.533, b: 0.583, c: 0.54, d: 0.583, e: 0.546, f: 0.314, g: 0.584, h: 0.581, i: 0.228, j: 0.228,
  k: 0.538, l: 0.228, m: 0.872, n: 0.58, o: 0.564, p: 0.583, q: 0.583, r: 0.369, s: 0.519, t: 0.313,
  u: 0.581, v: 0.56, w: 0.808, x: 0.539, y: 0.563, z: 0.526,
  "0": 0.637, "1": 0.386, "2": 0.583, "3": 0.602, "4": 0.634, "5": 0.579, "6": 0.607, "7": 0.551,
  "8": 0.609, "9": 0.607, ".": 0.298, "-": 0.416, "&": 0.628, "·": 0.298,
};

/** Width of the text's longest word, in em. */
export function widestEm(text: string): number {
  return Math.max(...text.split(/\s+/).map((w) => [...w].reduce((sum, c) => sum + (EM[c] ?? 0.75), 0)));
}

/** CSS font-size for a heading: as large as fits its longest word, up to `max` pixels. */
export function fitDisplay(text: string, max = 180): string {
  return `min(calc(100cqi / ${(widestEm(text) * 1.06).toFixed(3)}), ${max}px)`;
}
