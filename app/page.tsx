import Link from 'next/link';
import Image from 'next/image';
import { wpFetch, fmtDate } from '@/lib/wp';

type PostsQuery = {
	posts: {
		nodes: Array<{
			title: string;
			slug: string;
			date: string;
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
		posts(first: 20) {
			nodes {
				title
				slug
				date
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

export default async function Home() {
	const data = await wpFetch<PostsQuery>(query);

	return (
		<main style={{ padding: 24, maxWidth: 980, margin: '0 auto' }}>
			<h1 style={{ marginBottom: 16 }}>Posts</h1>

			<div
				style={{
					display: 'grid',
					gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
					gap: 16,
				}}
			>
				{data.posts.nodes.map((p) => (
					<article
						key={p.slug}
						style={{
							border: '1px solid rgba(255,255,255,0.12)',
							borderRadius: 12,
							overflow: 'hidden',
						}}
					>
						<Link
							href={`/posts/${p.slug}`}
							style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
						>
							{/* 封面圖（有才顯示） */}
							{p.featuredImage?.node?.sourceUrl ? (
								<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9' }}>
									<Image
										src={p.featuredImage.node.sourceUrl}
										alt={p.featuredImage.node.altText ?? p.title}
										fill
										sizes='(max-width: 980px) 100vw, 330px'
										style={{ objectFit: 'cover' }}
									/>
								</div>
							) : (
								<div
									style={{
										width: '100%',
										aspectRatio: '16 / 9',
										background: 'rgba(255,255,255,0.06)',
									}}
								/>
							)}

							<div style={{ padding: 12 }}>
								<h3 style={{ margin: '0 0 8px 0' }}>{p.title}</h3>
								<small style={{ opacity: 0.8 }}>{fmtDate(p.date)}</small>
							</div>
						</Link>
					</article>
				))}
			</div>
		</main>
	);
}
