# 溫心智慧日照家庭聯絡簿暨家屬溝通管理系統 V2.0

本專案為整合「家屬端 LINE LIFF 行動介面」與「機構工作人員管理後台」之全端系統，支援每日家庭聯絡簿登打與審核、護理師／主任線上問題分流、安全私有活動照片上傳、AI 照服員文字潤飾整理與繁體中文 A4 PDF 報表列印。

## 系統需求

- Node.js 22.5+（或 `agy-node`，內建 `node:sqlite`）

## Windows 一鍵啟動（免安裝套件，解壓即用）

1. 解壓縮本資料夾後，直接雙擊 **`start.bat`**。
2. 系統已預先編譯好 `dist/server.cjs` 與前端資源，**免執行 `npm install`** 即可直接啟動。
3. 待伺服器於 Port `3000` 就緒後，會自動開啟瀏覽器 `http://localhost:3000`。
   - 若出現連接埠被佔用，請先關閉舊的執行視窗後再重新執行 `start.bat`。

## 開發模式啟動（Windows / macOS / Linux）

若需要修改原始碼進行開發：

1. 安裝相依套件：
   ```bash
   npm install
   ```

2. 建立環境變數檔（選用，若需啟用 AI 照服員文字整理請填入 `GEMINI_API_KEY`）：
   ```bash
   cp .env.example .env
   ```

3. 啟動開發伺服器（埠號 `3000`）：
   ```bash
   npm run dev
   ```

## 系統入口網址

- 雙視角體驗入口：`http://localhost:3000/`
- 家屬端 LINE LIFF：`http://localhost:3000/liff/`
- 機構工作人員後台：`http://localhost:3000/admin/`
