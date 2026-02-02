import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { wpFetch } from '@/lib/wp';

// GraphQL 型別定義
type PostsQuery = {
	posts: {
		nodes: Array<{
			title: string;
			slug: string;
			excerpt: string;
			featuredImage: null | {
				node: {
					sourceUrl: string;
					altText: string | null;
				};
			};
		}>;
	};
};

// 查詢文章（暫代產品資料）
const query = /* GraphQL */ `
	query PostsList {
		posts(first: 6) {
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

// Mock 產品分類資料
const categories = [
	{
		name: '電子產品',
		slug: 'electronics',
		description: '最新科技電子產品',
		icon: '💻',
	},
	{
		name: '工業設備',
		slug: 'industrial',
		description: '高效能工業解決方案',
		icon: '⚙️',
	},
	{
		name: '智慧家居',
		slug: 'smart-home',
		description: '智能生活新體驗',
		icon: '🏠',
	},
	{
		name: '辦公設備',
		slug: 'office',
		description: '提升工作效率',
		icon: '🖨️',
	},
];

export default async function Home() {
	const data = await wpFetch<PostsQuery>(query);

	return (
		<main>
			{/* Hero Section */}
			<section
				style={{
					padding: 'var(--spacing-3xl) 0',
					background: 'linear-gradient(135deg, var(--background) 0%, #EEF2FF 100%)',
				}}
			>
				<div className='container'>
					<div
						style={{
							display: 'grid',
							gridTemplateColumns: '1fr',
							gap: 'var(--spacing-2xl)',
							alignItems: 'center',
						}}
					>
						<div>
							<h1
								style={{
									fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
									lineHeight: 1.1,
									margin: '0 0 var(--spacing-lg) 0',
								}}
							>
								創新科技
								<br />
								<span style={{ color: 'var(--color-primary)' }}>驅動未來</span>
							</h1>
							<p
								style={{
									fontSize: '1.125rem',
									color: 'var(--foreground-muted)',
									margin: '0 0 var(--spacing-xl) 0',
									maxWidth: 500,
								}}
							>
								專注於提供高品質的企業解決方案，協助客戶實現數位轉型。探索我們的完整產品型錄，找到最適合您的解決方案。
							</p>
							<div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
								<Link href='/products' className='btn btn-cta'>
									瀏覽產品
								</Link>
								<Link href='/contact' className='btn btn-ghost'>
									聯絡我們
								</Link>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Categories Section */}
			<section className='section' style={{ background: 'var(--background-card)' }}>
				<div className='container'>
					<div className='section-title'>
						<h2>產品分類</h2>
						<p>瀏覽我們的產品分類，找到最符合您需求的解決方案</p>
					</div>

					<div className='grid-cols-4'>
						{categories.map((cat) => (
							<Link
								key={cat.slug}
								href={`/products/category/${cat.slug}`}
								className='card'
								style={{
									display: 'block',
									padding: 'var(--spacing-xl)',
									textAlign: 'center',
									textDecoration: 'none',
									cursor: 'pointer',
								}}
							>
								<span
									style={{
										fontSize: '2.5rem',
										display: 'block',
										marginBottom: 'var(--spacing-md)',
									}}
								>
									{cat.icon}
								</span>
								<h3
									style={{
										fontSize: '1.125rem',
										fontWeight: 600,
										margin: '0 0 var(--spacing-sm) 0',
										color: 'var(--foreground)',
									}}
								>
									{cat.name}
								</h3>
								<p
									style={{
										fontSize: '0.875rem',
										color: 'var(--foreground-muted)',
										margin: 0,
									}}
								>
									{cat.description}
								</p>
							</Link>
						))}
					</div>
				</div>
			</section>

			{/* Featured Products Section */}
			<section className='section' style={{ background: 'var(--background)' }}>
				<div className='container'>
					<div className='section-title'>
						<h2>精選產品</h2>
						<p>探索我們最受歡迎的產品系列</p>
					</div>

					<div className='grid-cols-3'>
						{data.posts.nodes.map((post) => (
							<ProductCard
								key={post.slug}
								title={post.title}
								slug={post.slug}
								description={post.excerpt?.replace(/<[^>]+>/g, '').slice(0, 80)}
								imageUrl={post.featuredImage?.node?.sourceUrl}
								imageAlt={post.featuredImage?.node?.altText ?? undefined}
							/>
						))}
					</div>

					<div style={{ textAlign: 'center', marginTop: 'var(--spacing-2xl)' }}>
						<Link href='/products' className='btn btn-primary'>
							查看更多產品
						</Link>
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section
				style={{
					padding: 'var(--spacing-3xl) 0',
					background: 'linear-gradient(135deg, var(--color-primary) 0%, #1D4ED8 100%)',
					color: 'white',
				}}
			>
				<div className='container'>
					<div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
						<h2 style={{ color: 'white', margin: '0 0 var(--spacing-md) 0' }}>準備好了嗎？</h2>
						<p style={{ opacity: 0.9, margin: '0 0 var(--spacing-xl) 0' }}>
							聯絡我們的專業團隊，獲取最適合您的解決方案
						</p>
						<div
							style={{
								display: 'flex',
								justifyContent: 'center',
								gap: 'var(--spacing-md)',
								flexWrap: 'wrap',
							}}
						>
							<Link
								href='/contact'
								className='btn'
								style={{ background: 'white', color: 'var(--color-primary)' }}
							>
								立即諮詢
							</Link>
							<Link
								href='tel:+886212345678'
								className='btn'
								style={{
									background: 'transparent',
									color: 'white',
									border: '1px solid rgba(255,255,255,0.4)',
								}}
							>
								致電：02-1234-5678
							</Link>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
