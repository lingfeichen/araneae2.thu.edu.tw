# 行為生態實驗室網站（第二版）

東海大學生命科學系 行為生態實驗室（卓逸民教授）的中英文網站，純 HTML／CSS／JavaScript，可以直接放在 GitHub Pages。

- `index.html`：入口，依瀏覽器語言前往 `zh/` 或 `en/`
- `zh/`、`en/`：首頁、研究主題、科普（動畫與離線小遊戲）、主持人、成員、研究計畫、出版論文、聯絡我們、連結、網站地圖
- `css/site.css`：版面與動畫（字體：Noto Sans TC／微軟正黑體；會尊重「減少動態效果」設定）
- `js/site.js`：捲動出現效果、數字動畫、成員資料視窗、論文搜尋、站內搜尋
- `js/games.js`：科普頁的問答與「找出真正的蜘蛛」小遊戲（不需網路）
- `img/`：照片
- `lib/people_lib_pub/`、`lib/publications_lib_pdf/`：論文 PDF

用 GitHub 網頁上傳時，一次最多 100 個檔案：先傳 `lib` 以外的所有東西，再把整個 `lib` 資料夾拖上去。
- 圖示與動畫都是 SVG，直接寫在各頁 HTML 裡
