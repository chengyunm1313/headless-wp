📘 PRD 提示詞（Headless WordPress 版）

公司產品型錄官方網站（WPGraphQL + Next.js）

⸻

一、角色設定（非常重要）

你是一位 資深全端工程師 + Technical PM，
熟悉以下技術與實務：
• Headless WordPress（WPGraphQL、ACF）
• Next.js（App Router）
• SEO / 效能 / 企業官網架構
• 可長期維護、可擴充的系統設計

你的任務不是只「把畫面做出來」，
而是設計一個未來能持續成長的企業產品型錄系統。

⸻

二、專案背景與目標（Goal）

本專案是一個 公司官方產品型錄網站，具備以下目標：
• 使用 WordPress 作為 Headless CMS
• 前端完全獨立（Next.js）
• 內容人員只需進 WordPress 後台操作
• 前端只透過 GraphQL API（WPGraphQL） 取資料
• SEO、效能、可維護性優先

⸻

三、系統架構（Architecture）

整體架構

WordPress (CMS)
├─ Products（自訂 Post Type）
├─ Product Categories（Taxonomy）
├─ ACF（產品規格 / 資訊）
└─ WPGraphQL (+ ACF for WPGraphQL)
↓
GraphQL API
↓
Next.js（App Router）
├─ Server Components 為主
├─ SEO Metadata
├─ Next Image
└─ 靜態 / 動態混合渲染

⸻

四、WordPress 內容模型（非常關鍵）

1️⃣ Product（自訂 Post Type）

每個產品代表一個 Product post。

基本欄位（內建）
• title（產品名稱）
• slug（URL）
• content（產品完整介紹）
• featured image（產品主視覺）

ACF 欄位（需可由 GraphQL 取得）
• shortDescription（簡介）
• specs（Repeater）
• label（規格名稱）
• value（規格內容）
• gallery（多張圖片）
• highlightFeatures（重點功能，Array）

⸻

2️⃣ Product Category（Taxonomy）
• slug
• name
• description

一個產品可屬於一個或多個分類。

⸻

五、前端頁面規劃（Next.js）

1️⃣ 首頁 /
• 公司價值主張（Hero）
• 主要產品分類入口
• 精選產品（Featured Products）
• CTA（聯絡我們 / 詢價）

資料來源：
• GraphQL：products + featuredImage

⸻

2️⃣ 產品分類頁 /products/[category]
• 顯示該分類下的所有產品
• 每個產品顯示：
• featuredImage
• title
• shortDescription
• SEO：分類頁 metadata

⸻

3️⃣ 產品詳情頁 /products/[slug]（核心）

顯示單一產品完整資訊：
• 產品名稱
• 主視覺圖片（featured image / gallery）
• 簡介
• 詳細說明（content）
• 規格列表（ACF specs）
• CTA（聯絡 / 詢價）

資料來源：
• GraphQL：product(id: slug, idType: SLUG)

⸻

六、GraphQL 設計原則

查詢原則
• 所有頁面都用 最小必要 query
• 明確型別（TypeScript）
• 可重用 query（避免重複）

範例：產品列表

query ProductsList {
products(first: 20) {
nodes {
title
slug
featuredImage {
node {
sourceUrl
altText
}
}
}
}
}

範例：單一產品

query ProductBySlug($slug: ID!) {
product(id: $slug, idType: SLUG) {
title
content
featuredImage {
node {
sourceUrl
altText
}
}
}
}

⸻

七、技術實作要求（對 AI 的明確指示）

請你：1. 先設計資料型別（TypeScript types）2. 建立 wpFetch 等共用 GraphQL 工具 3. 使用 Next.js App Router 4. 頁面預設使用 Server Components 5. 所有圖片使用 Next Image 6. 為每個產品頁建立 SEO metadata 7. 程式碼需模組化、可維護 8. 不要一次寫太多，請「一步一步產出」

⸻

八、非功能需求（Non-Functional）
• SEO 優先（title / description / OG image）
• 良好效能（圖片最佳化、避免過度 client JS）
• 易於擴充（未來可加：
• 多語系
• 詢價表單
• 登入後台
• 電商）

⸻

九、輸出格式要求（非常重要）

請依序輸出：

1️⃣ 系統與資料架構說明
2️⃣ GraphQL Schema / Query 設計
3️⃣ TypeScript 型別
4️⃣ Next.js 頁面實作（可直接貼上用）
5️⃣ 設計決策簡短說明
