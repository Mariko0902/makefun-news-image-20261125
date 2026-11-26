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
const png = resvg.render().asPng();
await writeFile(new URL("./entry.png", import.meta.url), png);

const mainUrl = new URL("./main.ts", import.meta.url);
const main = await readFile(mainUrl, "utf8");
const embeddedPngPattern = /const embeddedPngBase64 = "[A-Za-z0-9+/=]*";/;
if (!embeddedPngPattern.test(main)) {
  throw new Error("Could not find embeddedPngBase64 in main.ts");
}
const updatedMain = main.replace(
  embeddedPngPattern,
  `const embeddedPngBase64 = "${png.toString("base64")}";`,
);
await writeFile(mainUrl, updatedMain);
