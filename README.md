# Battle Chem 官網 v8｜戰術筆記與統一美術

這是獨立靜態網站，不包含遊戲原始碼，也不包含影片合成工程或存檔。

## 開啟
解壓縮後開 `index.html`；影片若在本機受瀏覽器限制，請使用本地靜態伺服器（`python -m http.server 8000`）或部署後檢查。

## GitHub Pages 建議
1. 在 GitHub 建立獨立公開 repo `battlechem-site`（原遊戲 repo 繼續 private）。
2. 將這個資料夾內的檔案與 assets 一起提交到 main 根目錄，不要只上傳 ZIP。使用 Git、GitHub Desktop 或 Codex，因為影片約 43 MB，GitHub 網頁上傳單檔上限 25 MiB；Git 一般單檔上限 100 MiB。
3. Repo Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save。保留 `.nojekyll`。
4. 等 GitHub Pages 顯示部署成功後，預期網址為 `https://b13209033.github.io/battlechem-site/`（實際以 Settings → Pages 為準）。
5. PDF 獨立網址預期為 `https://b13209033.github.io/battlechem-site/BattleChem-guide.pdf`。宣傳影片預期為 `https://b13209033.github.io/battlechem-site/assets/promo.mp4`，也可另外放 YouTube 非公開／公開影片，供課程長期觀看。
6. 用無痕視窗驗證網站、PDF、影片及正式 itch.io 遊戲入口；不要提交未部署的預期網址。

私人 repo 也可用有效的 GitHub Pro 從指定分支／資料夾公開 Pages。公開的 Pages 檔案可被任何訪客下載，請勿放秘密。若 Pro 到期，私有 repo 的 Pages 可能失去資格，獨立公開 repo 不依賴學生資格。

## 功能與來源
- `index.html` / `style.css` / `site.js`：v6 視覺延伸；桌面垂直章節導航與滾輪單段定位、橫向探索、8 個角色展示頁、主畫面動作、自動／手動播放、傳單式教學與圖片放大。
- `assets/promo.mp4`：使用者上傳的最終版 MP4 原檔，131.5667 秒；保留音訊。影片區不自動播放，離開時暫停。
- `assets/final/`：從 2026-12-14 宣傳影片來源包的實際片段截取。原始片段與存檔沒有發布。
- `guide-content.json`：從本次可取得的 HTML5 發布包內建玩法導覽直接整理。2026-12-14 宣傳片用於畫面補充；若 itch.io 最新遊戲內文之後有變動，需同步更新。
- `BattleChem-guide.pdf`：四頁 A4 宣傳說明文件，含可點超連結、QR Code、五階段新手教學與核准戰術筆記。`guide-print.html` 是其排版來源，可在 Chromium 以 A4、無邊界、背景圖形啟用列印成 PDF。
- 7 位化學角色的靜止立繪及走路／攻擊均源自遊戲素材。萊塔與菲米採用原有立繪及網頁設計的短點火演出，不是遊戲原始骨架動畫。原始動作序列解析度較低，放大時比靜態立繪模糊。
- 手機與過高的教學內容保留自然捲動與 proximity 停靠，避免強行截斷內容；桌面一般章節用 JS 單次手勢前進一節。正文可複製；導航、圖像與按鈕不選取、不原生拖曳。

## 發布前
所有對外試玩網址固定為 `https://b13209033.itch.io/battlechem`。部署後仍需驗證真正的網站與影片播放。GitHub Pages 為公開靜態主機，不應把私密原始碼、存檔、憑證放進公開網站。

## v8 增修
- 戰術筆記三個橫向頁：反應技巧、酸鹼中和隊、氣泡連鎖隊。只包含兩則核准技巧與兩組開局參考。
- `design-tokens.css` 是網頁和 PDF 排版來源共用的色票、字體及基礎樣式變數；`tactics.css` 是共用的戰術版型，`guide-print.html` 另有 A4 尺寸調整。
- 網頁原本的垂直分段、橫向圖鑑、影片、教學與正式遊戲網址保留。桌面導覽連結以章節定位計算對齊，新增戰術筆記導航。
- 不包含完整攻略與任何原始研究文件、研究數據、亂數種子、完整通關配置或原始影片工程。
- 小蘇打立繪取自遊戲發布包（同版原始素材），其餘角色素材沿用 v7。
- 測試：Chromium 1440×900、1280×720、390×844 內嵌頁面測試三個戰術頁切換、無整頁水平溢出、桌面上下滾輪章節定位；未發現 JS 例外。PDF 四頁及 QR Code 三處解碼與文字連結通過。正式部署、影片播放、手機實機手勢仍需檢查。
