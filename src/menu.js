import { previewUrl, targets } from "./drive.js";

const menuId = "gdrive-download-to-preview";

export function register(api) {
  const { contextMenus, runtime, i18n, tabs } = api;

  async function install() {
    try {
      await contextMenus.removeAll();
      const menu = {
        id: menuId,
        title: i18n.getMessage("preview"),
        contexts: ["link"],
        targetUrlPatterns: targets,
      };
      if (runtime.getBrowserInfo) {
        menu.icons = { 16: "icons/16.png", 32: "icons/32.png" };
      }
      // create returns an ID, even when an asynchronous error follows.
      contextMenus.create(menu, () => {
        if (runtime.lastError) console.warn("Menu registration failed");
      });
    } catch {
      console.warn("Menu setup failed");
    }
  }

  async function click(info, tab) {
    if (info.menuItemId !== menuId) return;
    const url = previewUrl(info.linkUrl);
    if (!url || !Number.isInteger(tab?.windowId) || tab.windowId < 0) return;
    const options = { url, active: false, windowId: tab.windowId };
    if (Number.isInteger(tab.index) && tab.index >= 0)
      options.index = tab.index + 1;
    try {
      await tabs.create(options);
    } catch {
      console.warn("Preview tab unavailable");
    }
  }

  // Register synchronously on every wake. Both browsers persist the menu.
  runtime.onInstalled.addListener(install);
  contextMenus.onClicked.addListener(click);
}
