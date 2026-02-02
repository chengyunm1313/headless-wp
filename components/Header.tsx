import Link from 'next/link';

/**
 * 網站頁首導覽列
 * 固定於頂部，包含 Logo、主要導覽連結與 CTA 按鈕
 */
export default function Header() {
	return (
		<header
			style={{
				position: 'sticky',
				top: 0,
				zIndex: 100,
				background: 'rgba(248, 250, 252, 0.95)',
				backdropFilter: 'blur(8px)',
				borderBottom: '1px solid var(--border)',
			}}
		>
			<div className='container'>
				<nav
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						height: 64,
					}}
				>
					{/* Logo */}
					<Link
						href='/'
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '0.5rem',
							fontFamily: 'var(--font-heading)',
							fontWeight: 700,
							fontSize: '1.25rem',
							color: 'var(--foreground)',
							textDecoration: 'none',
						}}
					>
						TechCorp
					</Link>

					{/* 主要導覽 */}
					<ul
						style={{
							display: 'flex',
							listStyle: 'none',
							margin: 0,
							padding: 0,
							gap: '2rem',
						}}
					>
						<li>
							<Link
								href='/'
								style={{
									fontSize: '0.875rem',
									fontWeight: 500,
									color: 'var(--foreground-muted)',
									textDecoration: 'none',
								}}
							>
								首頁
							</Link>
						</li>
						<li>
							<Link
								href='/products'
								style={{
									fontSize: '0.875rem',
									fontWeight: 500,
									color: 'var(--foreground-muted)',
									textDecoration: 'none',
								}}
							>
								產品
							</Link>
						</li>
						<li>
							<Link
								href='/about'
								style={{
									fontSize: '0.875rem',
									fontWeight: 500,
									color: 'var(--foreground-muted)',
									textDecoration: 'none',
								}}
							>
								關於我們
							</Link>
						</li>
						<li>
							<Link
								href='/contact'
								style={{
									fontSize: '0.875rem',
									fontWeight: 500,
									color: 'var(--foreground-muted)',
									textDecoration: 'none',
								}}
							>
								聯絡
							</Link>
						</li>
					</ul>

					{/* CTA 按鈕 */}
					<Link href='/contact' className='btn btn-cta'>
						立即諮詢
					</Link>
				</nav>
			</div>
		</header>
	);
}
