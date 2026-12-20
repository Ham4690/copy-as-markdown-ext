// タイトルと URL から Markdown リンクを作る純関数。
export function toMarkdownLink(title, url) {
  const safeTitle = String(title ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\\[\]]/g, "\\$&");
  const safeUrl = String(url ?? "").replace(/\(/g, "%28").replace(/\)/g, "%29");
  return `[${safeTitle}](${safeUrl})`;
}
