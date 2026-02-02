import type { Metadata } from 'next';
import Link from 'next/link';
import { wpFetch } from '@/lib/wp';
import { PRODUCT_CATEGORIES_QUERY } from '@/lib/queries/products';

export const metadata: Metadata = {
	title: '產品型錄 | TechCorp',
	description: '瀏覽 TechCorp 完整產品型錄，涵蓋電子產品、工業設備、智慧家居與辦公設備。',
};

// GraphQL 型別
type ProductCategoriesQuery = {
	productCategories: {
		nodes: Array<{
			name: string;
			slug: string;
			count: number | null;
			description: string | null;
		}>;
	};
};

export default async function ProductsPage() {
	const data = await wpFetch<ProductCategoriesQuery>(PRODUCT_CATEGORIES_QUERY);
	const categories = data.productCategories.nodes;

	return (
		<main style={{ padding: 'var(--spacing-3xl) 0', minHeight: '60vh' }}>
			<div className='container'>
				{/* 頁面標題 */}
				<div style={{ textAlign: 'center', marginBottom: 'var(--spacing-3xl)' }}>
					<h1 style={{ margin: '0 0 var(--spacing-md) 0' }}>產品型錄</h1>
					<p
						style={{
							color: 'var(--foreground-muted)',
							maxWidth: 500,
							margin: '0 auto',
						}}
					>
						探索我們完整的產品系列，找到最符合您需求的解決方案
					</p>
				</div>

				{/* 分類列表 */}
				{categories.length > 0 ? (
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
							gap: 'var(--spacing-lg)',
							maxWidth: 800,
							margin: '0 auto',
						}}
					>
						{categories.map((cat) => (
							<Link
								key={cat.slug}
								href={`/products/category/${cat.slug}`}
								className='card'
								style={{
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'space-between',
									padding: 'var(--spacing-xl)',
									textDecoration: 'none',
									cursor: 'pointer',
								}}
							>
								<div>
									<h2
										style={{
											fontSize: '1.25rem',
											margin: '0 0 var(--spacing-sm) 0',
											color: 'var(--foreground)',
										}}
									>
										{cat.name}
									</h2>
									{cat.description && (
										<p
											style={{
												fontSize: '0.875rem',
												color: 'var(--foreground-muted)',
												margin: '0 0 var(--spacing-sm) 0',
											}}
										>
											{cat.description}
										</p>
									)}
									{cat.count !== null && cat.count > 0 && (
										<span
											style={{
												fontSize: '0.75rem',
												fontWeight: 500,
												color: 'var(--color-primary)',
											}}
										>
											{cat.count} 項產品
										</span>
									)}
								</div>
								<span style={{ color: 'var(--foreground-muted)' }}>
									<svg
										width='24'
										height='24'
										viewBox='0 0 24 24'
										fill='none'
										stroke='currentColor'
										strokeWidth='2'
									>
										<path d='M5 12h14M12 5l7 7-7 7' />
									</svg>
								</span>
							</Link>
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
						<p>目前沒有產品分類</p>
						<p style={{ fontSize: '0.875rem' }}>請在 WordPress 後台建立產品分類</p>
					</div>
				)}
			</div>
		</main>
	);
}
