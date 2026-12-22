// Prints curriculo/index.html to PDF with the installed Chrome.
//   node scripts/curriculo.mjs                      -> Curriculo-Joao-Pedro-Gurgel.pdf, no e-mail (not published)
//   node scripts/curriculo.mjs saida.pdf eu@mail    -> private version with e-mail
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const out = resolve(process.argv[2] ?? "Curriculo-Joao-Pedro-Gurgel.pdf");
const email = process.argv[3];
const chrome =
  process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const temp = resolve("curriculo/.print.html");
writeFileSync(
  temp,
  readFileSync("curriculo/index.html", "utf8").replace(
    "<!--email-->",
    email ? `<li><a href="mailto:${email}">${email}</a></li>` : "",
  ),
);
try {
  execFileSync(chrome, [
    "--headless=new",
    "--no-pdf-header-footer",
    "--allow-file-access-from-files",
    "--virtual-time-budget=4000",
    `--print-to-pdf=${out}`,
    pathToFileURL(temp).href,
  ]);
} finally {
  rmSync(temp, { force: true });
}
