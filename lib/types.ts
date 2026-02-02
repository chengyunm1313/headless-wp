/**
 * Product 相關 GraphQL 型別定義
 */

// 產品圖片
export type FeaturedImage = {
	node: {
		sourceUrl: string;
		altText: string | null;
	};
};

// 產品分類
export type ProductCategory = {
	name: string;
	slug: string;
};

// ACF 欄位
export type ProductAcf = {
	shortDescription: string | null;
	specsText: string | null;
};

// 產品（列表用）
export type ProductListItem = {
	title: string;
	slug: string;
	excerpt: string | null;
	featuredImage: FeaturedImage | null;
	productCategories: {
		nodes: ProductCategory[];
	};
};

// 產品（詳情用）
export type ProductDetail = ProductListItem & {
	content: string;
	productInfo: {
		shortDescription: string | null;
		specsText: string | null;
		catalogurl: string | null;
	} | null;
};

// GraphQL 查詢結果型別
export type ProductsListQuery = {
	products: {
		nodes: ProductListItem[];
	};
};

export type ProductBySlugQuery = {
	product: ProductDetail | null;
};

export type ProductCategoriesQuery = {
	productCategories: {
		nodes: ProductCategory[];
	};
};
