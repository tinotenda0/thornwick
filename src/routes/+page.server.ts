import type { PageServerLoad } from './$types';
import { articles } from '$lib/data/articles';
import { buildings } from '$lib/data/buildings';

export const load: PageServerLoad = () => {
	const featuredArticle = articles.find((a) => a.featured) ?? articles[0];
	const latestArticles = articles.filter((a) => !a.featured).slice(0, 3);
	const spotlightBuildings = buildings.slice(0, 3);

	return {
		featuredArticle,
		latestArticles,
		spotlightBuildings
	};
};
