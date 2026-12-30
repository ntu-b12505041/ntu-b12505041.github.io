# 余子安 Zi-An Yu：個人網站

中英雙語的靜態網站。沒有建置步驟，也沒有第三方請求或追蹤程式（字型放在 `assets/`）。

## 本機預覽
在這個資料夾執行 `python -m http.server 8000`，再開啟 http://localhost:8000。

## 語言
- 預設依瀏覽器語言顯示，按右上角按鈕可切換。
- 要直接給英文版連結時，用 `https://ntu-b12505041.github.io/?lang=en`。

## 維護
- 每段文字都有 `class="zh"` 與 `class="en"` 兩個版本，修改時兩邊一起改。
- PR 狀態寫在 `index.html` 的 vLLM 段落，合併後把「審查中 / open」改成「已合併 / merged」。
- 頁尾的更新日期要手動改。
- 公司、實驗室與團隊專案的數字，只放履歷上已有的。不放電話、未發表的完整結果或公司內部細節。
- `assets/share.png` 是分享連結時顯示的預覽圖。

字型 Schibsted Grotesk 採 SIL Open Font License，授權見 `assets/schibsted-grotesk-LICENSE.txt`。
