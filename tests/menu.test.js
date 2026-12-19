import test from "node:test";
import assert from "node:assert/strict";
import { register } from "../src/menu.js";

const valid = {
  menuItemId: "gdrive-download-to-preview",
  linkUrl: "https://drive.google.com/uc?id=a_b&resourcekey=0-x",
};
const source = { index: 2, windowId: 11 };
const dest = {
  active: false,
  windowId: 11,
  url: "https://drive.google.com/file/d/a_b/view?resourcekey=0-x",
};

function mock(items = [], firefox = false) {
  const pages = [];
  const listeners = {};
  function event(key) {
    return {
      addListener(fn) {
        assert.equal(listeners[key], undefined);
        listeners[key] = fn;
      },
    };
  }
  const api = {
    runtime: {
      onInstalled: event("install"),
      getBrowserInfo: firefox ? () => {} : undefined,
    },
    contextMenus: {
      onClicked: event("click"),
      async removeAll() {
        await Promise.resolve();
        items.length = 0;
      },
      create(menu, callback) {
        items.push(menu);
        callback();
        return menu.id;
      },
    },
    tabs: {
      async create(options) {
        pages.push(options);
      },
    },
    i18n: {
      getMessage(key) {
        assert.equal(key, "preview");
        return "Localized";
      },
    },
  };
  register(api);
  return { api, listeners, pages, items };
}

for (const firefox of [true, false]) {
  test(
    (firefox ? "Firefox" : "Chromium") +
      " install, update, simulated restart and wake",
    async () => {
      const { items, listeners } = mock([], firefox);
      assert.equal(items.length, 0);
      for (const reason of ["install", "update", "browser_update"]) {
        await listeners.install({ reason });
        assert.equal(items.length, 1);
        assert.equal(items[0].title, "Localized");
        assert.equal(items[0].id, valid.menuItemId);
        assert.deepEqual(items[0].contexts, ["link"]);
        const patterns = items[0].targetUrlPatterns;
        assert.ok(patterns.includes("https://drive.google.com/uc?id=*"));
        assert.ok(
          patterns.includes("https://drive.google.com/u/*/open?*&id=*"),
        );
        assert.ok(
          patterns.includes(
            "https://drive.usercontent.google.com/download?%69%64=*",
          ),
        );
        assert.ok(
          patterns.every((p) =>
            /^https:\/\/drive\.(?:usercontent\.)?google\.com\/(?:u\/\*\/)?(?:uc|open|download)\?(?:\*&)?(?:i|%69)(?:d|%64)=\*$/.test(
              p,
            ),
          ),
        );
        assert.equal(new Set(patterns).size, patterns.length);
        assert.deepEqual(
          items[0].icons,
          firefox ? { 16: "icons/16.png", 32: "icons/32.png" } : undefined,
        );
      }
      for (let i = 0; i < 3; i++) {
        const wake = mock(items, firefox);
        assert.equal(items.length, 1);
        await wake.listeners.click(valid, source);
        assert.deepEqual(wake.pages, [{ ...dest, index: 3 }]);
      }
    },
  );
}

test("no unrelated clicks or fallback to an unknown window", async () => {
  const { listeners, pages } = mock();
  for (const args of [
    [{}],
    [{ ...valid, menuItemId: "other" }, source],
    [{ ...valid, linkUrl: "https://example.org/" }, source],
    [valid],
    [valid, { windowId: -1 }],
    [valid, {}],
  ])
    await listeners.click(...args);
  assert.deepEqual(pages, []);
  await listeners.click(valid, { windowId: 11 });
  assert.deepEqual(pages, [dest]);
});

test("errors are handled without logging URLs or raw exceptions", async (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  const { api, listeners, pages } = mock();
  const fail = () => {
    throw Error(valid.linkUrl);
  };
  api.contextMenus.create = (_, callback) => {
    api.runtime.lastError = { message: valid.linkUrl };
    callback();
  };
  await listeners.install();
  api.contextMenus.create = fail;
  await listeners.install();
  api.contextMenus.removeAll = async () => fail();
  await listeners.install();
  const create = api.tabs.create;
  api.tabs.create = async () => fail();
  await listeners.click(valid, source);
  api.tabs.create = fail;
  await listeners.click(valid, source);
  api.tabs.create = create;
  await listeners.click(valid, source);
  assert.equal(pages.length, 1);
  assert.deepEqual(
    warn.mock.calls.map((c) => c.arguments),
    [
      ["Menu registration failed"],
      ["Menu setup failed"],
      ["Menu setup failed"],
      ["Preview tab unavailable"],
      ["Preview tab unavailable"],
    ],
  );
});
