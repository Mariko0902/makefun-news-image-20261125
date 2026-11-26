import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const svg = await readFile(new URL("./frontpage.svg", import.meta.url));
const resvg = new Resvg(svg, {
  fitTo: { mode: "width", value: 1024 },
  font: {
    fontFiles: [
      fileURLToPath(new URL("./fonts/Inter-Regular.ttf", import.meta.url)),
      fileURLToPath(new URL("./fonts/Inter-Bold.ttf", import.meta.url)),
    ],
    loadSystemFonts: false,
    defaultFontFamily: "Inter",
  },
});
await writeFile(new URL("./entry.png", import.meta.url), resvg.render().asPng());
