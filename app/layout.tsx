import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
	title: 'TechCorp - 企業產品型錄',
	description: '專注於提供高品質的企業解決方案，協助客戶實現數位轉型。瀏覽我們的完整產品型錄。',
	keywords: ['產品型錄', '企業解決方案', 'TechCorp'],
	openGraph: {
		title: 'TechCorp - 企業產品型錄',
		description: '專注於提供高品質的企業解決方案',
		type: 'website',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='zh-TW'>
			<body>
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
