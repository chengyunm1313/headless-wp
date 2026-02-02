/**
 * Product 相關 GraphQL 查詢
 */

// 產品列表查詢
export const PRODUCTS_LIST_QUERY = /* GraphQL */ `
	query ProductsList($first: Int = 12) {
		products(first: $first) {
			nodes {
				title
				slug
				excerpt
				featuredImage {
					node {
						sourceUrl
						altText
					}
				}
				productCategories {
					nodes {
						name
						slug
					}
				}
			}
		}
	}
`;

// 依 slug 查詢單一產品（WPGraphQL Product CPT 不支援 idType: SLUG，改用 where 過濾）
export const PRODUCT_BY_SLUG_QUERY = /* GraphQL */ `
	query ProductBySlug($slug: String!) {
		products(where: { name: $slug }, first: 1) {
			nodes {
				title
				slug
				content
				excerpt
				featuredImage {
					node {
						sourceUrl
						altText
					}
				}
				productCategories {
					nodes {
						name
						slug
					}
				}
				productInfo {
					shortDescription
					specsText
					catalogurl
				}
			}
		}
	}
`;

// 產品分類列表查詢
export const PRODUCT_CATEGORIES_QUERY = /* GraphQL */ `
	query ProductCategories {
		productCategories {
			nodes {
				name
				slug
			}
		}
	}
`;

// 依分類查詢產品
export const PRODUCTS_BY_CATEGORY_QUERY = /* GraphQL */ `
	query ProductsByCategory($categorySlug: String!, $first: Int = 20) {
		products(
			first: $first
			where: {
				taxQuery: { taxArray: [{ taxonomy: PRODUCTCATEGORY, field: SLUG, terms: [$categorySlug] }] }
			}
		) {
			nodes {
				title
				slug
				excerpt
				featuredImage {
					node {
						sourceUrl
						altText
					}
				}
			}
		}
	}
`;
