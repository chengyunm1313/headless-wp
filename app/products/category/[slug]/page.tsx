import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { wpFetch } from '@/lib/wp';

// Mock 分類資料
const categoriesData: Record<string, { name: string; description: string }> = {
	electronics: {
		name: '電子產品',
		description: '最新科技電子產品，包含筆電、平板、智慧型裝置等',
	},
	industrial: {
		name: '工業設備',
		description: '高效能工業解決方案，提升生產效率',
	},
	'smart-home': {
		name: '智慧家居',
		description: '智能生活新體驗，讓家更智慧便利',
	},
	office: {
		name: '辦公設備',
		description: '專業辦公設備，提升工作效率',
	},
};

// GraphQL 型別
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

const query = /* GraphQL */ `
	query PostsList {
		posts(first: 12) {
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

type Props = {
	params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const categoryInfo = categoriesData[slug];

	if (!categoryInfo) {
		return { title: '分類不存在' };
	}

	return {
		title: `${categoryInfo.name} | TechCorp 產品型錄`,
		description: categoryInfo.description,
	};
}

export default async function CategoryPage({ params }: Props) {
	const { slug } = await params;
	const categoryInfo = categoriesData[slug];

	if (!categoryInfo) {
		return notFound();
	}

	// 暫時使用 posts 資料代替 products
	const data = await wpFetch<PostsQuery>(query);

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
						<a
							href='/products'
							style={{ color: 'var(--foreground-muted)', textDecoration: 'none' }}
						>
							產品型錄
						</a>
						<span style={{ color: 'var(--foreground-muted)' }}>/</span>
						<span style={{ color: 'var(--foreground-muted)' }}>{categoryInfo.name}</span>
					</nav>
					<h1 style={{ margin: '0 0 var(--spacing-sm) 0' }}>{categoryInfo.name}</h1>
					<p style={{ color: 'var(--foreground-muted)', margin: 0 }}>{categoryInfo.description}</p>
				</div>

				{/* 產品列表 */}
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
			</div>
		</main>
	);
}
