import Link from 'next/link';

/**
 * 網站頁尾
 * 包含公司資訊、快速連結與版權聲明
 */
export default function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer
			style={{
				background: 'var(--background-card)',
				borderTop: '1px solid var(--border)',
				padding: 'var(--spacing-3xl) 0 var(--spacing-xl)',
			}}
		>
			<div className='container'>
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
						gap: 'var(--spacing-xl)',
						marginBottom: 'var(--spacing-2xl)',
					}}
				>
					{/* 公司資訊 */}
					<div>
						<Link
							href='/'
							style={{
								fontFamily: 'var(--font-heading)',
								fontWeight: 700,
								fontSize: '1.5rem',
								color: 'var(--foreground)',
								textDecoration: 'none',
							}}
						>
							TechCorp
						</Link>
						<p
							style={{
								marginTop: 'var(--spacing-md)',
								color: 'var(--foreground-muted)',
								fontSize: '0.875rem',
								lineHeight: 1.6,
								maxWidth: 300,
							}}
						>
							專注於提供高品質的企業解決方案，協助客戶實現數位轉型。
						</p>
					</div>

					{/* 快速連結 */}
					<div>
						<h4
							style={{
								fontSize: '0.875rem',
								fontWeight: 600,
								marginBottom: 'var(--spacing-md)',
								color: 'var(--foreground)',
							}}
						>
							快速連結
						</h4>
						<ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
							<li style={{ marginBottom: 'var(--spacing-sm)' }}>
								<Link
									href='/products'
									style={{
										fontSize: '0.875rem',
										color: 'var(--foreground-muted)',
										textDecoration: 'none',
									}}
								>
									產品型錄
								</Link>
							</li>
							<li style={{ marginBottom: 'var(--spacing-sm)' }}>
								<Link
									href='/about'
									style={{
										fontSize: '0.875rem',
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
										color: 'var(--foreground-muted)',
										textDecoration: 'none',
									}}
								>
									聯絡我們
								</Link>
							</li>
						</ul>
					</div>

					{/* 聯絡資訊 */}
					<div>
						<h4
							style={{
								fontSize: '0.875rem',
								fontWeight: 600,
								marginBottom: 'var(--spacing-md)',
								color: 'var(--foreground)',
							}}
						>
							聯絡資訊
						</h4>
						<ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
							<li
								style={{
									marginBottom: 'var(--spacing-sm)',
									fontSize: '0.875rem',
									color: 'var(--foreground-muted)',
								}}
							>
								<span style={{ color: 'var(--foreground)', fontWeight: 500 }}>電話：</span>
								+886-2-1234-5678
							</li>
							<li
								style={{
									marginBottom: 'var(--spacing-sm)',
									fontSize: '0.875rem',
									color: 'var(--foreground-muted)',
								}}
							>
								<span style={{ color: 'var(--foreground)', fontWeight: 500 }}>信箱：</span>
								info@techcorp.com
							</li>
							<li
								style={{
									fontSize: '0.875rem',
									color: 'var(--foreground-muted)',
								}}
							>
								<span style={{ color: 'var(--foreground)', fontWeight: 500 }}>地址：</span>
								台北市信義區xxx路xx號
							</li>
						</ul>
					</div>
				</div>

				{/* 版權聲明 */}
				<div
					style={{
						borderTop: '1px solid var(--border)',
						paddingTop: 'var(--spacing-lg)',
						textAlign: 'center',
					}}
				>
					<p
						style={{
							fontSize: '0.75rem',
							color: 'var(--foreground-muted)',
							margin: 0,
						}}
					>
						© {currentYear} TechCorp. All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
