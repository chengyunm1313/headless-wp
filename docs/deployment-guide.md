# Headless WordPress 部署上線指南

Headless WordPress 架構將前後端分離，因此部署策略與傳統 WordPress 不同。您需要分別部署「前端 (Next.js)」與「後端 (WordPress)」。

## 1. 架構總覽

| 元件                 | 建議平台                             | 網域範例            | 備註                                   |
| -------------------- | ------------------------------------ | ------------------- | -------------------------------------- |
| **前端 (Next.js)**   | **Vercel** (首選) 或 Netlify         | `www.your-site.com` | 負責呈現內容，透過 API 抓取資料        |
| **後端 (WordPress)** | **WP Engine**, **Cloudways**, Kinsta | `api.your-site.com` | 僅作為 CMS 與 API 來源，不直接服務訪客 |

---

## 2. 前端部署 (Next.js on Vercel)

Vercel 是 Next.js 的開發商，提供最佳的整合體驗（ISR, Image Optimization, Edge Network）。

### 部署步驟

1. **推送程式碼到 GitHub/GitLab**。
2. **在 Vercel 匯入專案**。
3. **設定環境變數 (Environment Variables)**：
   - `NEXT_PUBLIC_WORDPRESS_API_URL`: 您的正式站後端網址 (例如 `https://api.your-site.com/graphql`)
   - `WORDPRESS_AUTH_REFRESH_TOKEN` (選填): 若需預覽草稿功能才需要。

### 關鍵設定：圖片優化

在 `next.config.ts` 中，務必將正式站的後端網域加入 `remotePatterns`，否則圖片會無法顯示：

```typescript
const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'api.your-site.com', // 您的後端正式網域
			},
		],
	},
};
```

---

## 3. 後端部署 (WordPress)

後端僅負責提供 API，流量壓力比傳統 WP 小很多，但穩定性依然重要。

### 建議方案

- **Managed Hosting (推薦)**: Cloudways, Kinsta, WP Engine。由平台負責 Server 維護、備份與安全性。
- **VPS**: DigitalOcean, Linode。成本低，但需自行維護 Linux/PHP/MySQL 環境。

### 上線前檢查清單

1. **安裝 SSL 憑證**：確保 API 網址是 `https`。
2. **CORS 設定**：透過 WPGraphQL 設定，僅允許前端網域 (`www.your-site.com`) 存取 API，增加安全性。
3. **隱藏前端頁面**：安裝 "Headless Mode" 外掛或手動轉址，讓存取 `api.your-site.com` 的訪客自動跳轉到前端 `www.your-site.com`，避免內容重複 (Duplicate Content) 影響 SEO。

---

## 4. 前後端同步 (Webhooks & ISR)

這是 Headless 架構最重要的一環。當您在 WordPress 發布新文章時，前端 Next.js 需要知道並更新內容。

### 設定 ISR (Incremental Static Regeneration)

Next.js 支援 ISR，可以在不重新部署的情況下更新靜態頁面。
本專案的 `wpFetch` 預設使用了 `next: { revalidate: 3600 }` (範例數值)，代表快取會存活一段時間。

### 設定 Webhooks (即時更新)

為了讓發布文章後前端立即更新，建議設定 Webhook：

1. **Vercel 端**：在專案設定中建立 **Deploy Hook** URL。
2. **WordPress 端**：安裝 **WP Webhooks** 或 **WPGraphQL Smart Cache** 外掛。
3. **串接**：設定當 "Post Published" 或 "Post Updated" 時，觸發 Vercel 的 Hook URL。
   - _進階作法_：使用 On-demand Revalidation (需寫 API Route) 來只更新特定頁面，而非重建全站。

## 5. 常見問題與挑戰

### 預覽模式 (Preview Mode)

Headless 架構預設無法在 WordPress 後台按「預覽」直接看到結果。
**解法**：需在 Next.js 實作 Preview Mode API，並在 WordPress 安裝 "FaustWP" 或相關預覽外掛來串接。

### 表單功能 (Contact Forms)

傳統 WP 表單外掛 (CF7, Gravity Forms) 的前端樣式無法直接使用。
**解法**：

1. 使用 Headless 支援好的表單外掛 (如 Gravity Forms GraphQL)。
2. 改用第三方表單服務 (如 Typeform) 或是 Next.js Server Actions 串接 Email 服務 (Resend/SendGrid)。
