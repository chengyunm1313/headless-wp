import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
	title: '產品型錄 | TechCorp',
	description: '瀏覽 TechCorp 完整產品型錄，涵蓋電子產品、工業設備、智慧家居與辦公設備。',
};

// Mock 產品分類資料
const categories = [
	{
		name: '電子產品',
		slug: 'electronics',
		description: '最新科技電子產品，包含筆電、平板、智慧型裝置等',
		productCount: 24,
	},
	{
		name: '工業設備',
		slug: 'industrial',
		description: '高效能工業解決方案，提升生產效率',
		productCount: 18,
	},
	{
		name: '智慧家居',
		slug: 'smart-home',
		description: '智能生活新體驗，讓家更智慧便利',
		productCount: 12,
	},
	{
		name: '辦公設備',
		slug: 'office',
		description: '專業辦公設備，提升工作效率',
		productCount: 15,
	},
];

export default function ProductsPage() {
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
								<p
									style={{
										fontSize: '0.875rem',
										color: 'var(--foreground-muted)',
										margin: '0 0 var(--spacing-sm) 0',
									}}
								>
									{cat.description}
								</p>
								<span
									style={{
										fontSize: '0.75rem',
										fontWeight: 500,
										color: 'var(--color-primary)',
									}}
								>
									{cat.productCount} 項產品
								</span>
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
			</div>
		</main>
	);
}
