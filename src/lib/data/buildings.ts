export interface Building {
	slug: string;
	name: string;
	architect: string;
	year: number;
	location: string;
	country: string;
	style: string;
	status: 'standing' | 'demolished' | 'threatened';
	description: string;
	image: string;
	imageAlt: string;
	coordinates: string;
	floors?: number;
	units?: number;
}

export const buildings: Building[] = [
	{
		slug: 'trellick-tower',
		name: 'Trellick Tower',
		architect: 'Erno Goldfinger',
		year: 1972,
		location: 'North Kensington, London',
		country: 'United Kingdom',
		style: 'Brutalism',
		status: 'standing',
		floors: 31,
		units: 217,
		coordinates: '51.5223° N, 0.2037° W',
		description:
			'Completed in 1972, Trellick Tower was designed by Hungarian-British architect Erno Goldfinger for the Greater London Council. Its distinctive separate service tower, connected to the main residential slab by bridges at every third floor, has become one of the most recognised silhouettes on the London skyline. Listed Grade II* in 1998.',
		image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
		imageAlt: 'Tall brutalist tower block against blue sky'
	},
	{
		slug: 'barbican-estate',
		name: 'Barbican Estate',
		architect: 'Chamberlin, Powell and Bon',
		year: 1976,
		location: 'City of London',
		country: 'United Kingdom',
		style: 'Brutalism',
		status: 'standing',
		floors: 42,
		units: 2014,
		coordinates: '51.5202° N, 0.0963° W',
		description:
			'The Barbican Estate is the largest brutalist complex in the United Kingdom and one of the largest in Europe. Built on a bombed-out area of the City of London, it contains three towers — Cromwell, Shakespeare, and Lauderdale — along with lower terrace housing, an arts centre, schools, and a conservatory. Chamberlin, Powell and Bon designed it over a period of nearly thirty years.',
		image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
		imageAlt: 'Barbican arts centre exterior with lake in foreground'
	},
	{
		slug: 'habitat-67',
		name: 'Habitat 67',
		architect: 'Moshe Safdie',
		year: 1967,
		location: 'Montreal, Quebec',
		country: 'Canada',
		style: 'Modular Brutalism',
		status: 'standing',
		floors: 12,
		units: 146,
		coordinates: '45.4895° N, 73.5508° W',
		description:
			'Built for the 1967 World Exhibition, Habitat 67 consists of 354 prefabricated concrete boxes stacked and interconnected to form 146 apartments. Moshe Safdie designed it as his McGill University thesis, proposing that prefabrication could deliver affordable, dignified housing at urban density. The apartments were converted to condominiums in 1987 and are now among Montreal\'s most expensive properties.',
		image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
		imageAlt: 'Stacked concrete module housing from below'
	},
	{
		slug: 'robin-hood-gardens',
		name: 'Robin Hood Gardens',
		architect: 'Alison and Peter Smithson',
		year: 1972,
		location: 'Poplar, London',
		country: 'United Kingdom',
		style: 'New Brutalism',
		status: 'demolished',
		floors: 10,
		units: 213,
		coordinates: '51.5055° N, 0.0054° W',
		description:
			'Robin Hood Gardens was the only major completed housing project by Alison and Peter Smithson, the architects who coined the term "New Brutalism." Its curved concrete slab blocks were organised around a central mound intended as a protected communal landscape. The estate was demolished between 2017 and 2021 despite a campaign for listing that attracted international support. Panels from the building were acquired by the Victoria and Albert Museum.',
		image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
		imageAlt: 'Curved concrete housing block corridor'
	},
	{
		slug: 'boston-city-hall',
		name: 'Boston City Hall',
		architect: 'Kallmann McKinnell and Wood',
		year: 1968,
		location: 'Boston, Massachusetts',
		country: 'United States',
		style: 'Brutalism',
		status: 'standing',
		floors: 9,
		coordinates: '42.3608° N, 71.0581° W',
		description:
			'Boston City Hall sits on a nine-acre brick plaza at the heart of Government Center, a 1960s urban renewal district. Kallmann McKinnell and Wood won the design commission through an open competition in 1962. The building is one of the most photographed and most discussed brutalist public buildings in the United States, appearing on both "ugliest buildings" lists and on syllabi for architectural history courses.',
		image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
		imageAlt: 'Brutalist civic building facade'
	}
];

export function getBuilding(slug: string): Building | undefined {
	return buildings.find((b) => b.slug === slug);
}
