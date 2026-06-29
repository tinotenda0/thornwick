import type { PageServerLoad } from './$types';
import { buildings } from '$lib/data/buildings';

export const load: PageServerLoad = () => {
	return { buildings };
};
