import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { wpFetch } from '@/lib/wp';

// GraphQL 型別定義
type PostBySlugQuery = {
	post: null | {
		title: string;
		content: string;
		excerpt: string;
		featuredImage: null | {
			node: {
				sourceUrl: string;
				altText: string | null;
			};
		};
	};
};

const query = /* GraphQL */ `
	query PostBySlug($slug: ID!) {
		post(id: $slug, idType: SLUG) {
			title
			content
			excerpt
			featuredImage {
				node {
					sourceUrl
					altText
				}
			}
		}
	}
`;

const getPost = cache(async (slug: string) => {
	const data = await wpFetch<PostBySlugQuery>(query, { slug });
	return data.post;
});

type Props = {
	params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;

	if (!slug) return {};

	const post = await getPost(slug);
	if (!post) return {};

	return {
		title: `${post.title} | TechCorp 產品`,
		description: post.excerpt?.replace(/<[^>]+>/g, '').slice(0, 160),
		openGraph: {
			title: post.title,
			description: post.excerpt?.replace(/<[^>]+>/g, '').slice(0, 160),
			images: post.featuredImage?.node?.sourceUrl
				? [{ url: post.featuredImage.node.sourceUrl }]
				: undefined,
		},
	};
}

// Mock 規格資料
const mockSpecs = [
	{ label: '尺寸', value: '350 x 240 x 18 mm' },
	{ label: '重量', value: '1.8 kg' },
	{ label: '材質', value: '鋁合金機身' },
	{ label: '保固', value: '2 年原廠保固' },
];

export default async function ProductPage({ params }: Props) {
	const { slug } = await params;

	if (!slug) return notFound();

	const post = await getPost(slug);
	if (!post) return notFound();

	return (
		<main style={{ padding: 'var(--spacing-2xl) 0 var(--spacing-3xl)' }}>
			<div className='container'>
				{/* 麵包屑導覽 */}
				<nav
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 'var(--spacing-sm)',
						fontSize: '0.875rem',
						marginBottom: 'var(--spacing-xl)',
					}}
				>
					<Link
						href='/products'
						style={{ color: 'var(--foreground-muted)', textDecoration: 'none' }}
					>
						產品型錄
					</Link>
					<span style={{ color: 'var(--foreground-muted)' }}>/</span>
					<span style={{ color: 'var(--foreground-muted)' }}>{post.title}</span>
				</nav>

				{/* 產品主要區塊 */}
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
						gap: 'var(--spacing-2xl)',
						marginBottom: 'var(--spacing-3xl)',
					}}
				>
					{/* 產品圖片 */}
					<div
						style={{
							position: 'relative',
							aspectRatio: '4 / 3',
							background: 'var(--background-card)',
							borderRadius: 'var(--radius-lg)',
							overflow: 'hidden',
							border: '1px solid var(--border)',
						}}
					>
						{post.featuredImage?.node?.sourceUrl ? (
							<Image
								src={post.featuredImage.node.sourceUrl}
								alt={post.featuredImage.node.altText ?? post.title}
								fill
								sizes='(max-width: 1024px) 100vw, 50vw'
								style={{ objectFit: 'cover' }}
								priority
							/>
						) : (
							<div
								style={{
									width: '100%',
									height: '100%',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									color: 'var(--foreground-muted)',
									opacity: 0.5,
								}}
							>
								<svg
									width='64'
									height='64'
									viewBox='0 0 24 24'
									fill='none'
									stroke='currentColor'
									strokeWidth='1.5'
								>
									<rect x='3' y='3' width='18' height='18' rx='2' />
									<circle cx='8.5' cy='8.5' r='1.5' />
									<path d='m21 15-5-5L5 21' />
								</svg>
							</div>
						)}
					</div>

					{/* 產品資訊 */}
					<div>
						<h1 style={{ margin: '0 0 var(--spacing-lg) 0' }}>{post.title}</h1>

						{/* 簡介 */}
						{post.excerpt && (
							<p
								style={{
									fontSize: '1.125rem',
									color: 'var(--foreground-muted)',
									margin: '0 0 var(--spacing-xl) 0',
									lineHeight: 1.7,
								}}
								dangerouslySetInnerHTML={{
									__html: post.excerpt.replace(/<[^>]+>/g, ''),
								}}
							/>
						)}

						{/* 規格表 */}
						<div
							style={{
								background: 'var(--background-card)',
								border: '1px solid var(--border)',
								borderRadius: 'var(--radius-md)',
								padding: 'var(--spacing-lg)',
								marginBottom: 'var(--spacing-xl)',
							}}
						>
							<h3 style={{ fontSize: '1rem', margin: '0 0 var(--spacing-md) 0' }}>產品規格</h3>
							<dl style={{ margin: 0 }}>
								{mockSpecs.map((spec, index) => (
									<div
										key={spec.label}
										style={{
											display: 'flex',
											justifyContent: 'space-between',
											padding: 'var(--spacing-sm) 0',
											borderBottom:
												index < mockSpecs.length - 1 ? '1px solid var(--border)' : 'none',
										}}
									>
										<dt style={{ color: 'var(--foreground-muted)', fontSize: '0.875rem' }}>
											{spec.label}
										</dt>
										<dd style={{ margin: 0, fontWeight: 500, fontSize: '0.875rem' }}>
											{spec.value}
										</dd>
									</div>
								))}
							</dl>
						</div>

						{/* CTA 按鈕 */}
						<div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
							<Link href='/contact' className='btn btn-cta'>
								立即詢價
							</Link>
							<Link href='/contact' className='btn btn-ghost'>
								索取型錄
							</Link>
						</div>
					</div>
				</div>

				{/* 詳細說明 */}
				<section
					style={{
						maxWidth: 800,
						paddingTop: 'var(--spacing-2xl)',
						borderTop: '1px solid var(--border)',
					}}
				>
					<h2 style={{ margin: '0 0 var(--spacing-lg) 0' }}>產品說明</h2>
					<article
						style={{ lineHeight: 1.8, color: 'var(--foreground)' }}
						dangerouslySetInnerHTML={{ __html: post.content }}
					/>
				</section>

				{/* 返回連結 */}
				<div style={{ marginTop: 'var(--spacing-3xl)' }}>
					<Link
						href='/products'
						style={{
							display: 'inline-flex',
							alignItems: 'center',
							gap: 'var(--spacing-sm)',
							fontSize: '0.875rem',
							fontWeight: 500,
							color: 'var(--foreground-muted)',
							textDecoration: 'none',
						}}
					>
						<svg
							width='20'
							height='20'
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
						>
							<path d='M19 12H5M12 19l-7-7 7-7' />
						</svg>
						返回產品列表
					</Link>
				</div>
			</div>
		</main>
	);
}
