import type { RequestHandler } from './$types';
import { articles } from '$lib/data/articles';
import { buildings } from '$lib/data/buildings';

const SITE_URL = 'https://thornwick.review';

export const GET: RequestHandler = () => {
	const pages = [
		{ url: '', lastmod: '2025-06-28', priority: '1.0', changefreq: 'weekly' },
		{ url: '/articles', lastmod: '2025-06-28', priority: '0.9', changefreq: 'weekly' },
		{ url: '/buildings', lastmod: '2025-06-28', priority: '0.8', changefreq: 'monthly' },
		{ url: '/about', lastmod: '2025-06-01', priority: '0.5', changefreq: 'monthly' },
		...articles.map((a) => ({
			url: `/articles/${a.slug}`,
			lastmod: a.date,
			priority: '0.8',
			changefreq: 'yearly'
		})),
		...buildings.map((b) => ({
			url: `/buildings/${b.slug}`,
			lastmod: '2025-06-01',
			priority: '0.7',
			changefreq: 'yearly'
		}))
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
	.map(
		(p) => `  <url>
    <loc>${SITE_URL}${p.url}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
