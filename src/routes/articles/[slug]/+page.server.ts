import type { PageServerLoad } from './$types';
import { getArticle } from '$lib/data/articles';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = ({ params }) => {
	const article = getArticle(params.slug);
	if (!article) {
		throw error(404, { message: 'Article not found' });
	}
	return { article };
};
