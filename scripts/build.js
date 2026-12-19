import { mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { dirname } from "node:path";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { zipSync, unzipSync } from "fflate";

function save(path, data) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}

const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const { name, version } = json("package.json");
const sums = [];
const common = json("manifests/common.json");
const paths = [
  "background.js",
  "drive.js",
  "menu.js",
  ...Object.values(common.icons),
  ...["en", "es", "pt_BR"].map(
    (locale) => "_locales/" + locale + "/messages.json",
  ),
].sort();

function archiveFiles(browser, files) {
  const root = "dist/" + browser + "/";
  const file = name + "-" + version + "-" + browser + ".zip";
  save(root + file, zipSync(files, { level: 9, mtime: new Date(2000, 0, 1) }));
  const archive = readFileSync(root + file);
  const entries = unzipSync(archive);
  assert.deepEqual(Object.keys(entries), Object.keys(files));
  for (const [path, data] of Object.entries(entries))
    assert.ok(files[path].equals(data), path);
  const hash = createHash("sha256").update(archive).digest("hex");
  sums.push(hash + "  " + browser + "/" + file);
  console.log(
    file,
    Object.keys(entries).length,
    "files,",
    archive.length,
    "bytes",
  );
}

for (const browser of ["chromium", "firefox"]) {
  const manifest = {
    ...common,
    version,
    ...json("manifests/" + browser + ".json"),
  };
  const root = "dist/" + browser + "/";
  const files = {
    "manifest.json": Buffer.from(JSON.stringify(manifest, null, 2) + "\n"),
  };
  for (const path of paths) files[path] = readFileSync("src/" + path);
  rmSync(root + "unpacked", { recursive: true, force: true });
  for (const [path, data] of Object.entries(files))
    save(root + "unpacked/" + path, data);

  archiveFiles(browser, files);
}

// Explicit review source list. Keep local profiles, logs and store art out.
const source = {};
for (const path of [
  "BUILD.md",
  "LICENSE.md",
  "package.json",
  "package-lock.json",
  "eslint.config.js",
  "scripts/build.js",
  "tests/drive.test.js",
  "tests/manifest.test.js",
  "tests/menu.test.js",
  "manifests/common.json",
  "manifests/chromium.json",
  "manifests/firefox.json",
  "art/icon.svg",
  "art/256.png",
  "art/512.png",
  ...paths.map((path) => "src/" + path),
].sort()) {
  source[path] = path.endsWith(".png")
    ? readFileSync(path)
    : Buffer.from(readFileSync(path, "utf8").replaceAll("\r\n", "\n"));
}
archiveFiles("source", source);
save("dist/checksums/SHA256SUMS.txt", sums.join("\n") + "\n");
