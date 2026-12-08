# 工具庫

收藏好用的開源工具和網站。手機、電腦都能開，可以安裝成 App，沒網路也能看。

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 整個 APP（介面、程式、預載清單都在這一個檔） |
| `manifest.json` | 安裝成 App 的設定，包含 Android「分享到工具庫」 |
| `sw.js` | 離線快取。**改了 index.html 之後要把 `VERSION` 加一**，手機才會換新版 |
| `icon-*.png`、`apple-touch-icon.png` | App 圖示 |

## 功能

- 搜尋名稱、說明、標籤、筆記、網址；在電腦按 `/` 開始搜尋，按 Enter 直接開第一個結果，按 `N` 新增
- 依分類、狀態（常用／想試／試過）篩選，可以釘選；卡片和清單兩種顯示方式
- 貼上 GitHub 網址會自動抓說明、星數、語言和授權
- 每個工具可以寫筆記（用 \`反引號\` 包住的字會變成程式碼）、記下從哪裡找到
- 加入工具的方式：手動新增、匯入瀏覽器書籤（.html）、一次貼上多個網址、電腦書籤列小按鈕、Android 分享選單
- 匯出：備份檔（.json）、Markdown 清單

## 資料存在哪裡

只存在各裝置瀏覽器的 localStorage，不會上傳。手機和電腦要一樣時，到「設定與同步」：

- **同步連結**：產生連結傳給自己，在另一台用瀏覽器打開就會合併；裝成 App 的（尤其是 iPhone）改成複製連結，在 App 裡按「貼上同步連結」
- **備份檔**：匯出 .json，在另一台匯入

合併規則：兩邊新增的都保留，同一個工具以比較新的修改為準，刪掉的也會同步刪掉。

## 預載清單

`index.html` 裡的 `SEED`：從 Shop 底下各專案用過的工具、資安教材的練習平台、AI 集團 2026-12-02 雷達找到的開源工具整理而來，共 49 個。要改預載內容就改 `SEED`（每筆的 `id` 不要重複，也不要改舊的 `id`，同步合併靠它）。

## 本機預覽

在 Claude Code 開 preview「tool-library」（port 4178）。

## 網址

**https://wangcianyan.github.io/tool-library/**

用手機開這個網址，再「加到主畫面」（Android Chrome：選單 → 安裝應用程式；iPhone Safari：分享 → 加入主畫面），就會像 App 一樣出現在桌面。

## 更新網站

放在 GitHub Pages（repo `WangCianyan/tool-library`，main 分支根目錄）。改完檔案：

1. 改了 `index.html` 等檔案，記得把 `sw.js` 的 `VERSION` 加一
2. `git commit` 後 `git push`，一兩分鐘後網站就會更新

repo 是公開的，裡面只有程式和預載清單；你之後自己加的工具只存在裝置上，不會進 repo。
