#!/usr/bin/env node
/**
 * 构建到 dist/：
 *   npm run build           — 压缩 + 混乱模式（默认 Pages 源站）
 *   npm run build:plain     — 仅压缩，不混淆
 *   SITE_ORIGIN=http://38.55.194.234/pianke npm run build  — VPS 包（改 SEO 绝对地址）
 */
import * as esbuild from "esbuild";
import JavaScriptObfuscator from "javascript-obfuscator";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "dist");
const plain = process.argv.includes("--plain");

/** 源文件里写死的默认站；构建时可被 SITE_ORIGIN 覆盖 */
const DEFAULT_SITE = "https://hxl888.github.io/pianke";
const SITE_ORIGIN = (process.env.SITE_ORIGIN || DEFAULT_SITE).replace(/\/$/, "");

const ENTRIES = [
  { in: "js/visit.js", out: "js/visit.js" },
  { in: "js/hub.js", out: "js/hub.js" },
  { in: "js/hands.js", out: "js/hands.js" },
  { in: "js/breathe.js", out: "js/breathe.js" },
  { in: "js/mix.js", out: "js/mix.js" },
];

const COPY_FILES = ["favicon.svg", "og-cover.svg", "robots.txt", "sitemap.xml"];

const OBFUSCATE_HEAVY = {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.65,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.18,
  debugProtection: false,
  disableConsoleOutput: false,
  identifierNamesGenerator: "hexadecimal",
  renameGlobals: false,
  selfDefending: false,
  simplify: true,
  splitStrings: true,
  splitStringsChunkLength: 8,
  stringArray: true,
  stringArrayCallsTransform: true,
  stringArrayEncoding: ["base64"],
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersCount: 2,
  stringArrayWrappersChainedCalls: true,
  stringArrayWrappersType: "function",
  stringArrayThreshold: 0.8,
  transformObjectKeys: true,
  unicodeEscapeSequence: false,
  target: "browser",
};

const OBFUSCATE_LIGHT = {
  compact: true,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  debugProtection: false,
  identifierNamesGenerator: "hexadecimal",
  renameGlobals: false,
  selfDefending: false,
  simplify: true,
  splitStrings: false,
  stringArray: true,
  stringArrayCallsTransform: false,
  stringArrayEncoding: ["base64"],
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayThreshold: 0.75,
  transformObjectKeys: false,
  unicodeEscapeSequence: false,
  target: "browser",
};

const HEAVY_MAX_BYTES = 180 * 1024;

function ensureDir(p) {
  mkdirSync(p, { recursive: true });
}

function listHtml() {
  return readdirSync(root).filter((f) => f.endsWith(".html"));
}

function applySiteOrigin(text) {
  return text.split(DEFAULT_SITE).join(SITE_ORIGIN);
}

function rewriteHtml(src) {
  let html = readFileSync(src, "utf8");
  html = html.replace(/(\.\/js\/[\w.-]+\.js)\?v=[^"']+/g, "$1");
  html = html.replace(/(\.\/css\/[\w.-]+\.css)\?v=[^"']+/g, "$1");
  return applySiteOrigin(html);
}

async function bundleJs() {
  ensureDir(join(outDir, "js"));
  for (const entry of ENTRIES) {
    const result = await esbuild.build({
      absWorkingDir: root,
      entryPoints: [entry.in],
      bundle: true,
      format: "esm",
      platform: "browser",
      target: ["es2020"],
      minify: true,
      legalComments: "none",
      write: false,
      logLevel: "warning",
    });
    let code = result.outputFiles[0].text;
    if (!plain) {
      const heavy = Buffer.byteLength(code, "utf8") <= HEAVY_MAX_BYTES;
      const mode = heavy ? "heavy" : "light";
      process.stdout.write(`  obfuscate ${entry.out} (${mode}) … `);
      const obfuscated = JavaScriptObfuscator.obfuscate(
        code,
        heavy ? OBFUSCATE_HEAVY : OBFUSCATE_LIGHT
      );
      code = obfuscated.getObfuscatedCode();
      console.log("ok");
    } else {
      console.log(`  minify ${entry.out}`);
    }
    writeFileSync(join(outDir, entry.out), code, "utf8");
  }
}

async function minifyCss() {
  ensureDir(join(outDir, "css"));
  const cssIn = join(root, "css/styles.css");
  const result = await esbuild.build({
    absWorkingDir: root,
    entryPoints: [cssIn],
    bundle: false,
    minify: true,
    write: false,
    loader: { ".css": "css" },
    logLevel: "warning",
  });
  writeFileSync(join(outDir, "css/styles.css"), result.outputFiles[0].text, "utf8");
  console.log("  minify css/styles.css");
}

function copyStatic() {
  for (const f of COPY_FILES) {
    const src = join(root, f);
    if (!existsSync(src)) continue;
    let body = readFileSync(src, "utf8");
    if (f.endsWith(".txt") || f.endsWith(".xml") || f.endsWith(".html")) {
      body = applySiteOrigin(body);
      writeFileSync(join(outDir, f), body, "utf8");
    } else {
      cpSync(src, join(outDir, f));
    }
    console.log(`  copy ${f}`);
  }
  for (const f of listHtml()) {
    writeFileSync(join(outDir, f), rewriteHtml(join(root, f)), "utf8");
    console.log(`  html ${f}`);
  }
}

async function main() {
  console.log(
    plain
      ? `build:plain → dist/ (${SITE_ORIGIN})`
      : `build (minify + 混乱模式) → dist/ (${SITE_ORIGIN})`
  );
  rmSync(outDir, { recursive: true, force: true });
  ensureDir(outDir);
  await bundleJs();
  await minifyCss();
  copyStatic();

  const sizes = ENTRIES.map((e) => {
    const buf = readFileSync(join(outDir, e.out));
    return `  ${e.out}: ${(buf.length / 1024).toFixed(1)} KB`;
  });
  console.log("done.\n" + sizes.join("\n"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
