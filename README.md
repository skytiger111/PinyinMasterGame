# 🀄 拼音大師 (Pinyin Master)

一個基於現代 Web 技術建構的漢語拼音學習與練習平台。旨在透過互動與遊戲化的方式，幫助使用者掌握標準拼音構成。

## 🚀 核心功能 (Core Features)

### 1. 🔍 文字拆解器 (Pinyin Decomposer)
- **即時拆解**：輸入任何長度的中文字段，系統自動分析其聲母 (Initial)、韻母 (Final) 及聲調 (Tone)。
- **精確識別**：完美處理「多音字」、「兒化音」以及「零聲母」等複雜情況。
- **數據導出**：支援將拆解結果一鍵複製為表格格式，方便教學或筆記整理。

### 2. 🎮 拆解挑戰 (Game Challenge)
透過遊戲模式強化學習記憶，包含以下難度：
- � **簡單 (Easy)**：專注於聲母識別，適合初學者（15秒/題）。
- ⭐ **中等 (Medium)**：需同時選擇聲母與韻母，強化組合能力（10秒/題）。
- � **高級 (Hard)**：全方位挑戰聲母、韻母與聲調，考驗深厚功力（6秒/題）。

### 3. 🔊 語音朗讀系統 (Audio System)
- 整合 **Web Speech API**，提供標準漢語發音。
- 支援「單字朗讀」與「整段朗讀」，幫助使用者糾正發音細節。

### 4. 🏆 全球排行榜 (Local Leaderboard)
- 自動記錄各難度下的最高分與連擊紀錄。
- 支援暱稱儲存，實時展示個人進步軌跡。

## 🏗️ 技術架構 (Architecture)

本專案採用純粹且高效的技術棧：
- **Vite**：極速的前端開發伺服器與建置工具。
- **TypeScript**：強化類型安全，確保遊戲邏輯的嚴密性。
- **pinyin-pro**：行業領先的拼音處理庫，提供精確的拼音數據。
- **Glassmorphism UI**：採用毛玻璃質感與現代化配色方案。

## 📂 目錄結構

```text
pinyin-game/
├── src/
│   ├── engine/        # 核心引擎 (Router, Game Logic, Speech, Score)
│   ├── views/         # 頁面組件 (Home, Learn, Challenge, Decompose)
│   ├── pinyin-db/     # 拼音數據庫與題庫
│   └── theme/         # CSS 設計系統 (Base, Components, Layout)
└── public/            # 靜態資源
```

## 🛠️ 開發與安裝 (Get Started)

1. **安裝依賴**：
   ```bash
   npm install
   ```

2. **開發模式**：
   ```bash
   npm run dev
   ```

3. **生產建置**：
   ```bash
   npm run build
   ```

## 📝 製作團隊 (Attribution)

Developed with ❤️ by Skytiger & **Google Deepmind Antigravity Team**
