import Link from 'next/link';
import Image from 'next/image';

type ProductCardProps = {
	title: string;
	slug: string;
	description?: string;
	imageUrl?: string;
	imageAlt?: string;
};

/**
 * 產品卡片元件
 * 用於產品列表頁面展示單一產品
 */
export default function ProductCard({
	title,
	slug,
	description,
	imageUrl,
	imageAlt,
}: ProductCardProps) {
	return (
		<article className='card' style={{ cursor: 'pointer' }}>
			<Link
				href={`/products/detail/${slug}`}
				style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
			>
				{/* 產品圖片 */}
				<div
					style={{
						position: 'relative',
						width: '100%',
						aspectRatio: '16 / 10',
						background: 'var(--background)',
						overflow: 'hidden',
					}}
				>
					{imageUrl ? (
						<Image
							src={imageUrl}
							alt={imageAlt ?? title}
							fill
							sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
							style={{ objectFit: 'cover' }}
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
								width='48'
								height='48'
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
				<div style={{ padding: 'var(--spacing-lg)' }}>
					<h3
						style={{
							fontSize: '1.125rem',
							fontWeight: 600,
							margin: '0 0 var(--spacing-sm) 0',
							color: 'var(--foreground)',
						}}
					>
						{title}
					</h3>
					{description && (
						<p
							style={{
								fontSize: '0.875rem',
								color: 'var(--foreground-muted)',
								margin: '0 0 var(--spacing-md) 0',
								display: '-webkit-box',
								WebkitLineClamp: 2,
								WebkitBoxOrient: 'vertical',
								overflow: 'hidden',
							}}
						>
							{description}
						</p>
					)}
					<span
						style={{
							display: 'inline-flex',
							alignItems: 'center',
							gap: 'var(--spacing-xs)',
							fontSize: '0.875rem',
							fontWeight: 500,
							color: 'var(--color-primary)',
						}}
					>
						查看詳情
						<svg
							width='16'
							height='16'
							viewBox='0 0 24 24'
							fill='none'
							stroke='currentColor'
							strokeWidth='2'
						>
							<path d='M5 12h14M12 5l7 7-7 7' />
						</svg>
					</span>
				</div>
			</Link>
		</article>
	);
}
