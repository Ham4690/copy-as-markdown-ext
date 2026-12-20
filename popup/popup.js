import { toMarkdownLink } from "../lib/format.js";

const status = document.getElementById("status");
const preview = document.getElementById("preview");

document.getElementById("copy").addEventListener("click", async () => {
  status.className = "";
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab) throw new Error("no active tab");
    const markdown = toMarkdownLink(tab.title, tab.url);
    await navigator.clipboard.writeText(markdown);
    status.textContent = "✓ コピーしました";
    status.className = "ok";
    preview.textContent = markdown;
  } catch (e) {
    status.textContent = "コピーに失敗しました";
    status.className = "error";
    preview.textContent = String(e?.message ?? e);
  }
});
