# Copy as Markdown

現在のタブのタイトルと URL を `[タイトル](URL)` 形式でクリップボードにコピーする Chrome 拡張（Manifest V3、ビルド不要）。

## 機能
- 拡張アイコンの popup のボタンでコピー（成功すると popup にメッセージとプレビューを表示）
- キーボードショートカットでコピー（既定: `Ctrl+Shift+L` / Mac は `Command+Shift+L`。成功するとアイコンのバッジに `✓`、失敗は `!`）
- タイトル中の `[` `]` `\` はエスケープ、URL 中の `(` `)` は `%28` `%29` に変換

権限は `activeTab` と `scripting` のみ（`<all_urls>` は不使用）。

## 読み込み手順
1. Chrome で `chrome://extensions` を開く
2. 右上の「デベロッパー モード」をオンにする
3. 「パッケージ化されていない拡張機能を読み込む」でこのディレクトリを選択
4. ショートカットを変えたい場合は `chrome://extensions/shortcuts` で設定

## 動作確認
1. 任意のページ（例: https://example.com）を開き、拡張アイコンをクリック → ボタンを押す。「✓ コピーしました」が出ること。テキストエディタに貼り付けて `[Example Domain](https://example.com/)` になること
2. 同じページでショートカットを押す → バッジに `✓` が約 1.5 秒表示され、貼り付けて同じ結果になること
3. タイトルに `[` `]` を含むページ（例: `[WIP] test [1]`）で `\[WIP\] test \[1\]` となること
4. URL に括弧を含むページ（例: Wikipedia の `Foo_(bar)` 形式の記事）で `%28` `%29` になること
5. `chrome://extensions` 上でショートカットを押す → バッジに `!`（注入不可ページ）
6. ロジックの単体確認: `node test/format.test.mjs`（`ok` と出れば成功）

## 仕組み
ショートカットは service worker から直接クリップボードを使えないため、`chrome.scripting.executeScript` でアクティブタブに関数を注入してコピーする（`lib/copy.js`）。ショートカット実行時に `activeTab` が付与されるので追加のホスト権限は不要。`navigator.clipboard` が失敗した場合は `execCommand('copy')` にフォールバックする。

## 既知の制限
- `chrome://` ページ、Chrome ウェブストア等には注入できずコピー失敗（バッジ `!`）になる
- 今回のスコープ外: 選択範囲の Markdown 変換、引用コピー、右クリックメニュー
