# TechCorp Headless WP 示範專案

這是一個使用 **Next.js 16 (App Router)** 建構的 Headless WordPress 示範專案。透過 WPGraphQL 與 WordPress 後端串接，展示了高效能、SEO 友好的現代化電商/型錄網站架構。

## ✨ 主要功能

- **Headless 架構**：前端使用 Next.js，後端使用 WordPress，透過 GraphQL API 溝通。
- **產品型錄系統**：
  - 產品列表與分頁。
  - 產品分類篩選（支援中文 URL）。
  - 產品詳情頁面。
- **ACF 深度整合**：
  - 串接 Advanced Custom Fields (ACF) 顯示自訂欄位。
  - 功能範例：產品簡介、詳細規格文字、外部型錄連結（PDF/Google Drive）。
- **SEO 優化**：
  - 每個頁面透過 `generateMetadata` 動態生成 Title 與 Meta Description。
- **現代化設計**：
  - 使用原生 CSS Variables 實作深色模式與色彩系統。
  - 響應式 RWD 設計。

## 🛠️ 技術棧

- **前端框架**：[Next.js 16](https://nextjs.org/) (App Router)
- **開發語言**：TypeScript
- **資料串接**：GraphQL (WPGraphQL)
- **樣式方案**：Vanilla CSS Variables + CSS Modules (部分支援 Tailwind CSS)
- **WordPress 外掛需求**：
  - WPGraphQL
  - Advanced Custom Fields (ACF)
  - WPGraphQL for ACF

## 🚀 快速開始

### 1. 安裝依賴

```bash
npm install
```

### 2. 設定環境變數

請複製 `.env.local.example` (若無則直接建立) 至 `.env.local` 並設定您的 WordPress GraphQL 端點：

```bash
NEXT_PUBLIC_WORDPRESS_API_URL=http://your-wordpress-site.local/graphql
GRAPHQL_DEBUG=true
```

### 3. 啟動開發伺服器

```bash
npm run dev
```

開啟瀏覽器前往 [http://localhost:3000](http://localhost:3000) 即可看到結果。

## 📂 專案結構

```
headless-wp/
├── app/                  # Next.js App Router 頁面路由
│   ├── products/         # 產品相關頁面
│   │   ├── category/     # 產品分類頁 ([slug])
│   │   └── detail/       # 產品詳情頁 ([slug])
│   └── page.tsx          # 首頁
├── components/           # UI 元件 (如 ProductCard)
├── lib/                  # 工具函式庫
│   ├── wp.ts             # WordPress GraphQL Fetcher
│   ├── queries/          # GraphQL 查詢定義
│   └── types.ts          # TypeScript 型別定義
└── public/               # 靜態資源
```

## 📝 WordPress 設定備忘

若要完整體驗本專案功能，請確保 WordPress 後台已完成以下設定：

1. **ACF 欄位群組「產品資訊」**：
   - `shortDescription` (多行文字)：顯示於產品標題下方。
   - `specsText` (多行文字)：顯示於「產品規格」區塊。
   - `catalogurl` (網址)：用於「索取型錄」按鈕連結。
   - **重要**：需在欄位群組設定中啟用 "Show in GraphQL"，並設定 Field Group GraphQL Name 為 `productInfo`。

2. **自訂文章類型 (CPT)**：
   - 使用 CPT UI 或程式碼註冊 `product` (Products) 文章類型。
   - 啟用 GraphQL 支援 (Single Name: `product`, Plural Name: `products`)。
