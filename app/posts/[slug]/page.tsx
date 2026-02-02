import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { fmtDate, wpFetch } from '@/lib/wp';

type PostBySlugQuery = {
	post: null | {
		title: string;
		date: string;
		content: string;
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
			date
			content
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

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;

	// 防守
	if (!slug) return {};

	const post = await getPost(slug);
	if (!post) return {};
	return { title: post.title };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	console.log('slug =', slug);

	// 防守
	if (!slug) return notFound();

	const post = await getPost(slug);
	if (!post) return notFound();

	return (
		<main style={{ padding: 24 }}>
			{post.featuredImage?.node?.sourceUrl ? (
				<div style={{ margin: '16px 0' }}>
					<Image
						src={post.featuredImage.node.sourceUrl}
						alt={post.featuredImage.node.altText ?? post.title}
						width={1200}
						height={630}
						style={{ width: '100%', height: 'auto', borderRadius: 12 }}
						priority
					/>
				</div>
			) : null}
			<p>
				<Link href='/'>← Back</Link>
			</p>

			<h1>{post.title}</h1>
			<p>{fmtDate(post.date)}</p>

			<article dangerouslySetInnerHTML={{ __html: post.content }} />
		</main>
	);
}
