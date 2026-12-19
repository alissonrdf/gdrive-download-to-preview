import test from "node:test";
import assert from "node:assert/strict";
import { previewUrl } from "../src/drive.js";

const base = "https://drive.google.com/";
const content = "https://drive.usercontent.google.com/";
const id = "Test_a-9";
const view = base + "file/d/" + id + "/view";

for (const [input, expected] of [
  [base + "uc?id=" + id + "&export=download", view],
  [base + "uc?export=download&id=" + id, view],
  [base + "uc?id=" + id, view],
  [content + "download?id=" + id + "&confirm=t&uuid=x&authuser=0", view],
  [base + "open?id=" + id, view],
  [base + "u/0/uc?export=download&id=" + id, view],
  [base + "u/1/open?i%64=" + id, view],
  [
    content + "u/12/download?uuid=x&%69d=" + id + "&resourcekey=0-T",
    view + "?resourcekey=0-T",
  ],
  ["HTTPS://DRIVE.GOOGLE.COM:443/uc?%69%64=Test%5Fa%2D9#id=b", view],
  [base + "uc?uuid=z&fileid=wrong&id=" + id + "&otherid=wrong", view],
  [
    base + "uc?resource%6Bey=0%2DAb_1&id=" + id + "#fragment",
    view + "?resourcekey=0-Ab_1",
  ],
  [
    content + "download?id=" + id + "&resourcekey=0-key&export=download",
    view + "?resourcekey=0-key",
  ],
])
  test("convert " + input, () => {
    assert.equal(previewUrl(input), expected);
    assert.equal(previewUrl(expected), null);
  });

for (const input of [
  undefined,
  null,
  {},
  42,
  "",
  "bad",
  "//drive.google.com/uc?id=x",
  "http://drive.google.com/uc?id=x",
  "https://drive.google.com.evil.invalid/uc?id=x",
  "https://drive.google.com@evil.invalid/uc?id=x",
  "https://user@drive.google.com/uc?id=x",
  "https://@drive.google.com/uc?id=x",
  "https://drive.google.com:8080/uc?id=x",
  "https://drive.google.com./uc?id=x",
  "https://%64rive.google.com/uc?id=x",
  "https://evil.invalid/?url=" + base + "uc?id=x",
  content + "uc?id=x",
  ...[
    "download?id=x",
    "file/d/x/view",
    "drive/folders/abc?id=x",
    "folderview?id=x",
    "drive/u/0/folders/x",
    "uc/extra?id=x",
    "u//uc?id=x",
    "u/-1/open?id=x",
    "u/me/uc?id=x",
    "u/1/uc/?id=x",
    "u/1/d/uc?id=x",
    "u/2/download?id=x",
    "u/1/u/2/open?id=x",
    "u/1/../uc?id=x",
    "u/1/%2e%2e/uc?id=x",
    "u/0/uc?notid=x&uuid=abc",
    "uc?id=abc%00",
    "uc?id=abc%26id=xyz",
    "uc?id=abc&resourcekey=a&resource%6bey=b",
    "uc?resourcekey=0-A#id=z",
    "uc?id=abcd&export=download&%65xport=download",
    "other/../uc?id=x",
    "uc",
    "uc#?id=x",
    "uc?uuid=x",
    "uc?fileid=x&ID=x",
    "uc?id=",
    "uc?id=x&id=x",
    "uc?id=x&%69d=y",
    "uc?id=%2F",
    "uc?id=..",
    "uc?id=ab%3Fc",
    "uc?id=%",
    "uc?id=ab%0A",
    "uc?id=ab+c",
    "uc?id=ab%252Fc",
    "uc?id=x&resourcekey=",
    "uc?id=x&resourcekey=bad%23",
    "uc?id=x&resourcekey=a&resourcekey=b",
    "uc?id=x&export=view",
    "uc?export=download&id=x&export=download",
    "uc?id=x&export=",
  ].map((x) => base + x),
])
  test("ignore " + String(input), () => assert.equal(previewUrl(input), null));
