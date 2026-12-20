import { toMarkdownLink } from "./lib/format.js";
import { copyTextInPage } from "./lib/copy.js";

async function showBadge(text, color) {
  await chrome.action.setBadgeBackgroundColor({ color });
  await chrome.action.setBadgeText({ text });
  setTimeout(() => chrome.action.setBadgeText({ text: "" }), 1500);
}

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "copy-markdown") return;
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) throw new Error("no active tab");
    const markdown = toMarkdownLink(tab.title, tab.url);
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: copyTextInPage,
      args: [markdown],
    });
    if (!result?.result) throw new Error("copy failed");
    await showBadge("✓", "#2e7d32");
  } catch (e) {
    console.warn("copy-as-markdown:", e);
    await showBadge("!", "#c62828");
  }
});
