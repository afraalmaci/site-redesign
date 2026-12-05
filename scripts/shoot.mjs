// Dev helper: full-page screenshots + console errors for review routes.
import { chromium } from "playwright-core";
const [,, outDir, ...paths] = process.argv;
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome" });
for (const p of paths) {
  for (const [name, vp] of [["desk", { width: 1440, height: 900 }], ["mob", { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport: vp });
    const errs = [];
    page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errs.push(m.text()));
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto("http://localhost:3000" + p, { waitUntil: "networkidle" });
    // scroll through so whileInView reveals fire
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(1500);
    const file = `${outDir}/${p.replaceAll("/", "_") || "_root"}-${name}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log(file, errs.length ? "ERRORS: " + errs.join(" | ").slice(0, 600) : "no console errors");
    await page.close();
  }
}
await browser.close();
