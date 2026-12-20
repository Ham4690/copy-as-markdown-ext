// chrome.scripting.executeScript で対象タブに注入される関数。
// シリアライズされるため自己完結させること（外部参照禁止）。
export async function copyTextInPage(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    // ページ未フォーカス等で Clipboard API が失敗した場合のフォールバック
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    ta.remove();
    return ok;
  }
}
