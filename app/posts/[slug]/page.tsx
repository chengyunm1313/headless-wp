import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { fmtDate, wpFetch } from '@/lib/wp';

type PostBySlugQuery = {
	post: null | {
		title: string;
		date: string;
		content: string;
	};
};

const query = /* GraphQL */ `
	query PostBySlug($slug: ID!) {
		post(id: $slug, idType: SLUG) {
			title
			date
			content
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
	params: { slug: string };
}): Promise<Metadata> {
	const post = await getPost(params.slug);
	if (!post) return {};
	return { title: post.title };
}

export default async function PostPage({ params }: { params: { slug: string } }) {
	const post = await getPost(params.slug);
	if (!post) return notFound();

	return (
		<main style={{ padding: 24 }}>
			<p>
				<Link href='/'>← Back</Link>
			</p>

			<h1>{post.title}</h1>
			<p>{fmtDate(post.date)}</p>

			<article dangerouslySetInnerHTML={{ __html: post.content }} />
		</main>
	);
}
