// Screenshot a web page, including Fab Studio's 3D view. Changes nothing.
//
// Usage: node shot.mjs <url> <out.png> [wait-ms]
//
// Waits 9 s by default so the 3D view finishes loading. Uses software WebGL
// (SwiftShader) so it works without a screen. The page is 1600 x 1000 at 2x.
//
// Fab Studio designs: use the sandbox (port 4174). Opening /f/<family> on
// production (fabrication.cjlstudio.com, port 4173 on the shop computer)
// creates a design record when the family has none.
import { createRequire } from "node:module";
import path from "node:path";

const [url, out, wait = "9000"] = process.argv.slice(2);
if (!url || !out) {
  console.error("Usage: node shot.mjs <url> <out.png> [wait-ms]");
  process.exit(1);
}
if (/(:4173|\/\/fabrication\.cjlstudio\.com)\/f\//.test(url)) {
  console.error("Refusing /f/ on production (fabrication.cjlstudio.com, port 4173): opening a family can create a design. Use the sandbox on 4174.");
  process.exit(1);
}

// Playwright comes from the project this is run in. Outside one, it falls
// back to the personal-furniture checkout.
function loadPlaywright() {
  for (const root of [process.cwd(), path.join(process.env.HOME, "Documents/projects/personal-furniture")]) {
    try {
      return createRequire(path.join(root, "package.json"))("playwright");
    } catch {}
  }
  throw new Error("playwright not found; run this from a project that has it installed");
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(Number(wait));
// The software renderer sometimes fails one capture ("Unable to capture
// screenshot"). A second try a moment later works.
for (let attempt = 1; ; attempt++) {
  try {
    await page.screenshot({ path: out });
    break;
  } catch (error) {
    if (attempt === 3) throw error;
    await page.waitForTimeout(1000);
  }
}
await browser.close();
console.log(out);
