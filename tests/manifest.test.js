import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const common = json("manifests/common.json");

test("minimal localized MV3 manifests", () => {
  assert.equal(common.manifest_version, 3);
  assert.equal(common.default_locale, "en");
  assert.equal(
    common.homepage_url,
    "https://github.com/alissonrdf/gdrive-download-to-preview",
  );
  assert.deepEqual(common.permissions, ["contextMenus"]);
  assert.deepEqual(Object.keys(common).sort(), [
    "default_locale",
    "description",
    "homepage_url",
    "icons",
    "manifest_version",
    "name",
    "permissions",
  ]);
  assert.deepEqual(json("manifests/chromium.json"), {
    minimum_chrome_version: "123",
    background: { service_worker: "background.js", type: "module" },
  });
  assert.deepEqual(json("manifests/firefox.json"), {
    background: { scripts: ["background.js"], type: "module" },
    browser_specific_settings: {
      gecko: {
        id: "{9b03a36c-1031-42d8-9053-a7a54cb6413a}",
        strict_min_version: "142.0",
        data_collection_permissions: { required: ["websiteContent"] },
      },
    },
  });
  assert.match(
    json("package.json").version,
    /^(0|[1-9]\d{0,3})(\.(0|[1-9]\d{0,3})){2}$/,
  );
});
test("PNG references and intrinsic dimensions", () => {
  for (const size of [16, 24, 32, 48, 64, 96, 128, 256, 512]) {
    const file =
      size > 128 ? "art/" + size + ".png" : "src/" + common.icons[size];
    const bytes = readFileSync(file);
    assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(bytes.readUInt32BE(16), size);
    assert.equal(bytes.readUInt32BE(20), size);
  }
});
for (const locale of ["en", "pt_BR", "es"])
  test("complete locale " + locale, () => {
    const messages = json("src/_locales/" + locale + "/messages.json");
    for (const [key, max] of Object.entries({
      name: 75,
      description: 132,
      preview: 50,
    })) {
      if (key !== "preview") assert.equal(common[key], "__MSG_" + key + "__");
      const value = messages[key].message;
      assert.ok(value.trim() && value.length <= max, key);
    }
  });
