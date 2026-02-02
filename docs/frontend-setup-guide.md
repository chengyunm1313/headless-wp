# Headless WordPress 前端建置指南 (Next.js)

本指南說明如何從零開始，利用 AI 輔助重建本專案的前端架構。

## 1. 初始化專案

使用 Next.js 官方指令建立專案 (使用 App Router 與 TypeScript)：

```bash
npx create-next-app@latest headless-wp
# 選擇預設選項：
# - TypeScript: Yes
# - ESLint: Yes
# - Tailwind CSS: Yes (本專案部分使用 Vanilla CSS，但建議保留 Tailwind)
# - App Router: Yes
# - Src Directory: No (本專案架構直接在那目錄)
# - Import Alias: @/*
```

## 2. 關鍵依賴安裝

本專案核心依賴極簡，主要依賴 Next.js 原生 fetch API 即足夠。

```bash
# 本專案未使用額外 GraphQL Client (如 Apollo)，而是使用原生 fetch 封裝
# 若需要處理複雜 HTML 內容解析 (如 headless wordpress 內容)，可安裝：
npm install html-react-parser dompurify
```

## 3. AI 提示詞工程 (Prompt Engineering)

若要請 AI (如 Cursor, Windsurf, Copilot) 重建此專案，請使用以下結構化提示詞：

### 階段一：基礎架構與 API 封裝

> 「我要建立一個 Headless WordPress 網站。
> **技術棧**：Next.js 16 (App Router), TypeScript, Vanilla CSS Modules (或 Tailwind)。
> **目標**：
>
> 1. 請建立一個 `lib/wp.ts`，封裝一個 `wpFetch` 函式，使用原生 `fetch` 呼叫 WordPress GraphQL API。
> 2. 需支援環境變數 `NEXT_PUBLIC_WORDPRESS_API_URL`。
> 3. 定義基礎的 GraphQL 查詢 (Site Info, Menu)。
> 4. 請保持架構簡單，不要引入 Apollo Client。」

### 階段二：產品型錄功能 (Custom Post Type)

> 「我已經有 `product` 這個 Custom Post Type 在 WordPress 後台。
> **需求**：
>
> 1. 請在 `lib/queries/products.ts` 撰寫 GraphQL 查詢：
>    - `PRODUCTS_LIST_QUERY`: 取得產品列表 (標題, slug, 特色圖片, 摘要)。
>    - `PRODUCT_BY_SLUG_QUERY`: 依 slug 取得單一產品詳情。
> 2. 建立 `/app/products/page.tsx` 顯示產品網格列表。
> 3. 建立 `/app/products/detail/[slug]/page.tsx` 顯示產品內頁。
> 4. 請幫我定義完整的 TypeScript 型別介面 `Product`。」

### 階段三：產品分類與篩選 (Taxonomy)

> 「我要實作產品分類功能。
> **WordPress 設定**：Taxonomy 為 `product_category`。
> **需求**：
>
> 1. 更新 GraphQL 查詢，支援取得所有分類 (`productCategories`)。
> 2. 新增查詢 `PRODUCTS_BY_CATEGORY_QUERY`。
>    - **注意**：請使用巢狀查詢 `productCategory(id: SLUG) { products { ... } }`，因為 `taxQuery` 在某些 CPT 設定下可能不支援。
> 3. 建立 `/app/products/category/[slug]/page.tsx` 顯示該分類下的產品。
> 4. 確保 URL 支援中文 (使用 `decodeURIComponent`)。」

### 階段四：ACF 進階欄位整合

> 「我使用 ACF (Advanced Custom Fields) 新增了產品欄位。
> **欄位資訊**：
>
> - `shortDescription` (Text): 簡短描述
> - `specsText` (Textarea): 規格說明
> - `catalogurl` (URL): 外部型錄連結
>   **需求**：
>
> 1. 更新 `lib/queries/products.ts`，在產品詳情查詢中加入這些 ACF 欄位 (注意 GraphQL 欄位名稱通常是駝峰式，如 `productInfo { shortDescription }`)。
> 2. 更新 TypeScript 型別。
> 3. 在產品詳情頁：
>    - 若有 `specsText`，顯示規格區塊。
>    - 若有 `catalogurl`，顯示「索取型錄」按鈕並開新視窗。」

## 4. 專案目錄結構參考

```
.
├── app/
│   ├── products/
│   │   ├── category/[slug]/  # 分類頁
│   │   ├── detail/[slug]/    # 詳情頁
│   │   └── page.tsx          # 列表頁
│   └── page.tsx              # 首頁
├── components/               # 共用元件 (Navbar, Footer, ProductCard)
├── lib/
│   ├── wp.ts                 # API 串接核心
│   ├── queries/              # GQL 查詢檔
│   └── types.ts              # 型別定義
└── .env.local                # 環境變數
```
