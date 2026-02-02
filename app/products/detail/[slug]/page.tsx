import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { wpFetch } from '@/lib/wp';
import { PRODUCT_BY_SLUG_QUERY } from '@/lib/queries/products';

// 型別定義
type ProductDetail = {
	title: string;
	slug: string;
	content: string;
	excerpt: string | null;
	featuredImage: {
		node: {
			sourceUrl: string;
			altText: string | null;
		};
	} | null;
	productCategories: {
		nodes: Array<{ name: string; slug: string }>;
	};
	productInfo: {
		shortDescription: string | null;
		specsText: string | null;
		catalogurl: string | null;
	} | null;
};

type ProductBySlugQuery = {
	products: {
		nodes: ProductDetail[];
	};
};

const getProduct = cache(async (slug: string) => {
	const data = await wpFetch<ProductBySlugQuery>(PRODUCT_BY_SLUG_QUERY, { slug });
	return data.products.nodes[0] ?? null;
});

type Props = {
	params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;

	if (!slug) return {};

	// 解碼 URL 編碼的 slug（例如 %E6%B8%AC%E8%A9%A6%E7%94%A2%E5%93%81-a -> 測試產品-a）
	const decodedSlug = decodeURIComponent(slug);
	const product = await getProduct(decodedSlug);
	if (!product) return {};

	const description = product.excerpt?.replace(/<[^>]+>/g, '').slice(0, 160) ?? '';

	return {
		title: `${product.title} | TechCorp 產品`,
		description,
		openGraph: {
			title: product.title,
			description,
			images: product.featuredImage?.node?.sourceUrl
				? [{ url: product.featuredImage.node.sourceUrl }]
				: undefined,
		},
	};
}

export default async function ProductPage({ params }: Props) {
	const { slug } = await params;

	if (!slug) return notFound();

	// 解碼 URL 編碼的 slug
	const decodedSlug = decodeURIComponent(slug);
	const product = await getProduct(decodedSlug);
	if (!product) return notFound();

	// 從 ACF 欄位或 excerpt 取得產品簡介
	const shortDescription =
		product.productInfo?.shortDescription || product.excerpt?.replace(/<[^>]+>/g, '') || '';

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
					<span style={{ color: 'var(--foreground-muted)' }}>{product.title}</span>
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
						{product.featuredImage?.node?.sourceUrl ? (
							<Image
								src={product.featuredImage.node.sourceUrl}
								alt={product.featuredImage.node.altText ?? product.title}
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
						<h1 style={{ margin: '0 0 var(--spacing-lg) 0' }}>{product.title}</h1>

						{/* 產品簡介（使用 excerpt） */}
						{shortDescription && (
							<p
								style={{
									fontSize: '1.125rem',
									color: 'var(--foreground-muted)',
									margin: '0 0 var(--spacing-xl) 0',
									lineHeight: 1.7,
								}}
							>
								{shortDescription}
							</p>
						)}

						{/* 分類標籤 */}
						{product.productCategories.nodes.length > 0 && (
							<div
								style={{
									display: 'flex',
									gap: 'var(--spacing-sm)',
									flexWrap: 'wrap',
									marginBottom: 'var(--spacing-xl)',
								}}
							>
								{product.productCategories.nodes.map((cat) => (
									<Link
										key={cat.slug}
										href={`/products/category/${cat.slug}`}
										style={{
											fontSize: '0.75rem',
											padding: '4px 12px',
											background: 'var(--color-primary-light)',
											color: 'var(--color-primary)',
											borderRadius: '999px',
											textDecoration: 'none',
											fontWeight: 500,
										}}
									>
										{cat.name}
									</Link>
								))}
							</div>
						)}

						{/* CTA 按鈕 */}
						<div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
							<Link href='/contact' className='btn btn-cta'>
								立即詢價
							</Link>
							{product.productInfo?.catalogurl ? (
								<a
									href={product.productInfo.catalogurl}
									target='_blank'
									rel='noopener noreferrer'
									className='btn btn-ghost'
								>
									索取型錄
								</a>
							) : (
								<Link href='/contact' className='btn btn-ghost'>
									索取型錄
								</Link>
							)}
						</div>
					</div>
				</div>

				{/* 產品規格 */}
				{product.productInfo?.specsText && (
					<section
						style={{
							maxWidth: 800,
							paddingTop: 'var(--spacing-2xl)',
							borderTop: '1px solid var(--border)',
						}}
					>
						<h2 style={{ margin: '0 0 var(--spacing-lg) 0' }}>產品規格</h2>
						<div
							style={{
								lineHeight: 1.8,
								color: 'var(--foreground)',
								whiteSpace: 'pre-wrap',
							}}
						>
							{product.productInfo.specsText}
						</div>
					</section>
				)}

				{/* 詳細說明 */}
				{product.content && (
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
							dangerouslySetInnerHTML={{ __html: product.content }}
						/>
					</section>
				)}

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
