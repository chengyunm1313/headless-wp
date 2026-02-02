# Headless WordPress 後端設定指南

本指南說明如何設定 WordPress 以作為 Headless CMS，支援本專案的前端需求。

## 1. 基礎安裝

1. 安裝 WordPress (本地環境可使用 LocalWP, XAMPP 或 Docker)。
2. 設定固定網址 (Permalinks) 為「文章名稱 (Post name)」`/%postname%/` (這對 Rest API/GraphQL 路由很重要)。

## 2. 必裝外掛 (Plugins)

請在後台「外掛」區安裝並啟用以下外掛：

| 外掛名稱                         | 用途                                | 備註                                  |
| -------------------------------- | ----------------------------------- | ------------------------------------- |
| **WPGraphQL**                    | 提供 GraphQL API 端點               | 核心必裝                              |
| **Advanced Custom Fields (ACF)** | 建立自訂欄位                        | 免費版即可 (若需 Repeater 欄位需 Pro) |
| **WPGraphQL for ACF**            | 讓 ACF 欄位出現在 GraphQL Schema 中 | 橋接器                                |
| **Custom Post Type UI (CPT UI)** | 建立自訂文章類型 (如產品)           | 可選，亦可寫 code 建立                |

## 3. 設定自訂文章類型 (Product CPT)

使用 CPT UI 或 `functions.php` 建立：

- **Post Type Slug**: `product`
- **Plural Label**: `Products`
- **Singular Label**: `Product`
- **GraphQL 設定 (關鍵)**:
  - **Show in GraphQL**: `True` (開啟)
  - **GraphQL Single Name**: `product`
  - **GraphQL Plural Name**: `products`

## 4. 設定自訂分類 (Taxonomy)

建立產品分類：

- **Taxonomy Slug**: `product_category`
- **Attach to Post Type**: `product`
- **GraphQL 設定 (關鍵)**:
  - **Show in GraphQL**: `True`
  - **GraphQL Single Name**: `productCategory`
  - **GraphQL Plural Name**: `productCategories`

## 5. 設定 ACF 欄位 (Advanced Custom Fields)

建立一個欄位群組「產品資訊 (Product Info)」：

1. **基本設定**：
   - 將此群組顯示於 Post Type 等於 `product`。

2. **GraphQL 設定 (群組層級)**：
   - **Show in GraphQL**: `Yes` (開啟)
   - **GraphQL Field Name**: `productInfo` (這會是 API 中的第二層節點)

3. **新增欄位**：

| 欄位標籤 | 欄位名稱 (Name)    | 類型       | 說明             |
| -------- | ------------------ | ---------- | ---------------- |
| 產品簡介 | `shortDescription` | 文字區塊   | 顯示於標題下方   |
| 規格說明 | `specsText`        | 文字區塊   | 顯示於詳細內容區 |
| 產品型錄 | `catalogurl`       | 網址 (URL) | 按鈕連結         |

## 6. 整合驗證

設定完成後，請使用 GraphiQL IDE (WordPress 上方工具列) 測試查詢：

```graphql
query TestProductSetup {
	# 1. 測試產品列表
	products(first: 5) {
		nodes {
			title
			slug
			# 2. 測試 ACF 欄位
			productInfo {
				shortDescription
				catalogurl
			}
			# 3. 測試分類關聯
			productCategories {
				nodes {
					name
				}
			}
		}
	}
}
```

若上述查詢能成功返回資料，則後端已準備好對接 Next.js 前端。
