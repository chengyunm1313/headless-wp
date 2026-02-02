import Link from 'next/link';
import { wpFetch, fmtDate } from '@/lib/wp';

type PostsQuery = {
	posts: {
		nodes: Array<{
			title: string;
			slug: string;
			date: string;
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
			}
		}
	}
`;

export default async function Home() {
	const data = await wpFetch<PostsQuery>(query);

	return (
		<main style={{ padding: 24 }}>
			<h1>Posts</h1>

			<ul>
				{data.posts.nodes.map((p) => (
					<li key={p.slug}>
						<Link href={`/posts/${p.slug}`}>{p.title}</Link>（{fmtDate(p.date)}）
					</li>
				))}
			</ul>
		</main>
	);
}
