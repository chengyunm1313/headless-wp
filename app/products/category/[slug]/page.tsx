import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { wpFetch } from '@/lib/wp';
import { PRODUCTS_BY_CATEGORY_QUERY } from '@/lib/queries/products';

// GraphQL 型別
type ProductsByCategoryQuery = {
	productCategory: {
		products: {
			nodes: Array<{
				title: string;
				slug: string;
				excerpt: string | null;
				featuredImage: {
					node: {
						sourceUrl: string;
						altText: string | null;
					};
				} | null;
			}>;
		};
	} | null;
};

// 分類資訊查詢
const CATEGORY_INFO_QUERY = /* GraphQL */ `
	query CategoryInfo($slug: ID!) {
		productCategory(id: $slug, idType: SLUG) {
			name
			slug
			description
			count
		}
	}
`;

type CategoryInfoQuery = {
	productCategory: {
		name: string;
		slug: string;
		description: string | null;
		count: number | null;
	} | null;
};

type Props = {
	params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const decodedSlug = decodeURIComponent(slug);

	const data = await wpFetch<CategoryInfoQuery>(CATEGORY_INFO_QUERY, { slug: decodedSlug });
	const category = data.productCategory;

	if (!category) {
		return { title: '分類不存在' };
	}

	return {
		title: `${category.name} | TechCorp 產品型錄`,
		description: category.description ?? `瀏覽 ${category.name} 相關產品`,
	};
}

export default async function CategoryPage({ params }: Props) {
	const { slug } = await params;
	const decodedSlug = decodeURIComponent(slug);

	// 取得分類資訊與產品（可以合併查詢，但為了保持清晰先分開或者是合併，這裡我們用新的查詢結構一次取回產品）
	// 注意：PRODUCTS_BY_CATEGORY_QUERY 現在也會返回 productCategory，我們可以只用這個查詢，但為了保留分類資訊的完整性（如 description），
	// 我們可以考慮只需要一個查詢即可。不過目前架構是兩個查詢。
	// 讓我們只更新取得產品的部分。

	// 1. 取得基本分類資訊 (用於標題)
	const categoryData = await wpFetch<CategoryInfoQuery>(CATEGORY_INFO_QUERY, { slug: decodedSlug });
	const category = categoryData.productCategory;

	if (!category) {
		return notFound();
	}

	// 2. 取得產品
	const productsData = await wpFetch<ProductsByCategoryQuery>(PRODUCTS_BY_CATEGORY_QUERY, {
		categorySlug: decodedSlug,
	});

	// 如果分類存在但 productsData.productCategory 為 null (理論上不應該，除了查詢失敗)，給個空陣列
	const products = productsData.productCategory?.products.nodes ?? [];

	return (
		<main style={{ padding: 'var(--spacing-3xl) 0', minHeight: '60vh' }}>
			<div className='container'>
				{/* 頁面標題 */}
				<div style={{ marginBottom: 'var(--spacing-2xl)' }}>
					<nav
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 'var(--spacing-sm)',
							fontSize: '0.875rem',
							marginBottom: 'var(--spacing-md)',
						}}
					>
						<Link
							href='/products'
							style={{ color: 'var(--foreground-muted)', textDecoration: 'none' }}
						>
							產品型錄
						</Link>
						<span style={{ color: 'var(--foreground-muted)' }}>/</span>
						<span style={{ color: 'var(--foreground-muted)' }}>{category.name}</span>
					</nav>
					<h1 style={{ margin: '0 0 var(--spacing-sm) 0' }}>{category.name}</h1>
					{category.description && (
						<p style={{ color: 'var(--foreground-muted)', margin: 0 }}>{category.description}</p>
					)}
				</div>

				{/* 產品列表 */}
				{products.length > 0 ? (
					<div className='grid-cols-3'>
						{products.map((product) => (
							<ProductCard
								key={product.slug}
								title={product.title}
								slug={product.slug}
								description={product.excerpt?.replace(/<[^>]+>/g, '').slice(0, 80)}
								imageUrl={product.featuredImage?.node?.sourceUrl}
								imageAlt={product.featuredImage?.node?.altText ?? undefined}
							/>
						))}
					</div>
				) : (
					<div
						style={{
							textAlign: 'center',
							padding: 'var(--spacing-3xl)',
							color: 'var(--foreground-muted)',
						}}
					>
						<p>此分類目前沒有產品</p>
					</div>
				)}
			</div>
		</main>
	);
}
