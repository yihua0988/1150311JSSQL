# 🛍️ 活力購物網 (Vitality Shopping Network)
### 2026 動態網頁實作專案 - 1150311JSSQL

![Project Status](https://img.shields.io/badge/Status-Legendary-orange?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Tech-jQuery%204.0%20%7C%20Supabase%20%7C%20Chart.js-blue?style=for-the-badge)
![Design Style](https://img.shields.io/badge/Design-3D%20Glassmorphism-pink?style=for-the-badge)

這不僅是一個電商平台，更是將紮實的硬派實務底蘊與現代資訊科學技術完美融合的火力展示。捨棄笨重的外部依賴，全站以 **jQuery 4.0** 作為邏輯核心，搭配 **自定義 3D 多巴胺美學 CSS** 打造極致視覺，並無縫整合 **Supabase** 雲端資料庫，實現兼具效能與美感的全端即時數據管理。

---

## ✨ 核心特色 (Core Highlights)

### 🎨 傳說級視覺美學 (Visual Excellence)
* **3D Dopamine Style (多巴胺配色)**：運用超過 12 種精心調配的色彩，創造出極具活力且清爽的視覺張力。
* **Glassmorphism (玻璃擬物化)**：全站導覽列與功能卡片採用高強度模糊透視，營造極致的透明層次與呼吸感。
* **3D 立體互動與光影**：
  * **果凍按鈕**：具備真實物理下壓感、內部高光反射與漸層變色。
  * **懸浮空間感**：商品卡片與數據方塊皆具備 Z 軸位移效果與動態發光陰影。
* **動態呼吸背景**：首頁採用 15 秒循環的流動漸層渲染，賦予整站獨特的生命力。

### ⚡ 極致效能與前衛 UX (Performance & UX)
* **原生 APP 級操作體驗**：導入自訂 `ui-helper.js` 模組，實作**全域防誤觸手勢滑動 (Swipe to Navigate)**，手機端可無縫左右滑動切換後台系統。
* **前端智慧分頁系統**：資料表內建高效能 Pagination，支援即時過濾、狀態切換與自動歸零，大幅降低 DOM 渲染負擔。
* **Offline-First 靜態封包**：將 Bootstrap、Font Awesome、jQuery 及 Noto Sans TC 變數字體全數本地封包化，實現毫秒級的零延遲讀取。
* **純粹的原生佈局**：以 CSS Grid 與 Flexbox 精準控位，代碼結構極度精簡且具備高度語意化。

### 🔐 完備的商用邏輯 (Business Logic & Admin)
* **雲端資料庫整合**：透過 Supabase 實現商品上架管理、訂單建立狀態追蹤、以及庫存的精準扣減。
* **沉浸式管理員後台**：內建「深邃宇宙版」管理介面，包含獨立的配色系統、即時數據儀表板，以及串接 Chart.js 的動態銷售分析圖表。

---

### Supabase SQL展示

![Supabase SQL展示](https://github.com/user-attachments/assets/3a1ef94d-3ae6-426c-ba10-f554ab141512)

## 📂 專案目錄結構 (Folder Structure)

```text
1150311JSSQL/
├── index.html              # 品牌門面：首頁 (Hero Section + 特色承諾)
├── README.md               # 專案說明文件
├── css/
│   ├── all.min.css         # Font Awesome 7.2.0 專業圖示庫
│   ├── bootstrap.min.css   # 本機封包之網格排版框架
│   └── style.css           # 🚀 靈魂所在：全站 3D 多巴胺樣式定義
├── fonts/
│   └── NotoSansTC-VF.woff2 # 思源黑體無級別可變字型
├── webfonts/               # Font Awesome 向量圖示資源檔
└── HTML/
    ├── jquery-4.0.0.min.js # 前端邏輯核心
    ├── ui-helper.js        # 🌟 全域 UI 增強模組 (手勢滑動、防誤觸分頁)
    ├── products_all.html   # 前台商品總覽：支援放大預覽與批次加入購物車
    ├── cart.html           # 購物車管理：即時小計、庫存防呆與物流計算
    ├── checkout.html       # 安全結帳中心：表單驗證與訂單寫入
    ├── login.html          # 管理員入口：毛玻璃沈浸式登入頁面
    ├── admin.html          # 營運儀表板：多色動態統計圖表與營收概覽
    ├── orders.html         # 訂單管理系統：多維度過濾、狀態切換與明細查詢
    ├── customers.html      # 客戶名單管理：資料維護與軟刪除回收桶
    └── products.html       # 庫存管理系統：商品上架、調價與圖片上傳