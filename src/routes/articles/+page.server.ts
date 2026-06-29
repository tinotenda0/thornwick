import type { PageServerLoad } from './$types';
import { articles } from '$lib/data/articles';

export const load: PageServerLoad = () => {
	return { articles };
};
