import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{ protocol: 'http', hostname: 'wp-run.local' },
			// 保險：有些環境會變成 localhost
			{ protocol: 'http', hostname: 'localhost' },
		],
		// 開發環境允許本地圖片（解析到私有 IP）
		unoptimized: process.env.NODE_ENV === 'development',
	},
};

export default nextConfig;
