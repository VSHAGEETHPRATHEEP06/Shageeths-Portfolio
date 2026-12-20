import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";

/** Reads the files once and caches them, so the images can still be prerendered at build time. */
async function load() {
  "use cache";
  cacheLife("max");
  const read = (p: string) => readFile(join(process.cwd(), "src/assets", p), "base64");
  const [regular, bold, photo] = await Promise.all([read("fonts/inter-latin-400-normal.woff"), read("fonts/inter-latin-800-normal.woff"), read("portrait-square.jpg")]);
  return { regular, bold, photo };
}

/** Inter (regular and extra bold) and my photo, for the generated link-preview images. */
export async function ogAssets() {
  const { regular, bold, photo } = await load();
  return {
    photo: `data:image/jpeg;base64,${photo}`,
    fonts: [
      { name: "Inter", data: Buffer.from(regular, "base64"), weight: 400 as const, style: "normal" as const },
      { name: "Inter", data: Buffer.from(bold, "base64"), weight: 800 as const, style: "normal" as const },
    ],
  };
}
