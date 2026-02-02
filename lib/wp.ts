type GraphQLError = { message: string; [key: string]: any };
type GraphQLResponse<T> = { data?: T; errors?: GraphQLError[] };

export async function wpFetch<T>(query: string, variables?: Record<string, any>) {
	console.log('GraphQL variables =', variables);

	const endpoint = process.env.WORDPRESS_API_URL;
	if (!endpoint) throw new Error('Missing WORDPRESS_API_URL');

	const res = await fetch(endpoint, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ query, variables }),
		cache: process.env.NODE_ENV === 'development' ? 'no-store' : 'force-cache',
	});

	if (!res.ok) {
		const text = await res.text();
		throw new Error(`HTTP ${res.status}: ${text}`);
	}

	const json: GraphQLResponse<T> = await res.json();

	if (json.errors?.length) {
		throw new Error(json.errors.map((e) => e.message).join('\n'));
	}

	if (!json.data) throw new Error('No data returned from GraphQL');

	return json.data;
}

export function fmtDate(iso: string) {
	return new Date(iso).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' });
}
