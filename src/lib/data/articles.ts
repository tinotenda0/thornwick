export interface Article {
	slug: string;
	title: string;
	subtitle: string;
	author: string;
	authorRole: string;
	date: string;
	dateFormatted: string;
	readTime: number;
	category: string;
	excerpt: string;
	coverImage: string;
	coverAlt: string;
	featured: boolean;
	body: string;
}

export const articles: Article[] = [
	{
		slug: 'towers-we-love-to-hate',
		title: 'The Towers We Love to Hate',
		subtitle: 'Why brutalist housing blocks persist in the cultural imagination long after the wrecking ball.',
		author: 'Vera Okonkwo',
		authorRole: 'Senior Editor',
		date: '2025-06-15',
		dateFormatted: 'June 15, 2025',
		readTime: 11,
		category: 'Essay',
		featured: true,
		excerpt:
			'Decades of demolition have not erased them from our collective memory. The slab block, the point tower, the deck-access walkway — these forms haunt British social housing the way that Victorian terraces haunt detective fiction.',
		coverImage:
			'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80',
		coverAlt: 'Abstract concrete tower from below against grey sky',
		body: `
<p>Decades of demolition have not erased them from our collective memory. The slab block, the point tower, the deck-access walkway — these forms haunt British social housing the way that Victorian terraces haunt detective fiction.</p>

<p>There is a peculiar relationship between brutalist architecture and the public who inhabit or observe it. No style generates such consistent moral condemnation, and yet no style attracts more devoted scholarship. The same building that a politician will denounce as a "concrete monstrosity" will appear, in the same week, as the cover image of an architecture magazine.</p>

<h2>The Problem of Scale</h2>

<p>Part of the hostility stems from scale. Brutalist public housing was built at a register that previous residential architecture had never attempted. Trellick Tower in North Kensington rises 31 storeys. Park Hill in Sheffield contains 995 flats. The Barbican in the City of London has over 2,000 apartments across its three towers. These are not buildings at a human scale; they are neighbourhoods compressed into single structures.</p>

<p>That compression was, at the time of construction, considered a virtue. The architects of the welfare state believed that communal living could be engineered — that shared corridors, communal laundries, and "streets in the sky" would transplant the social fabric of the demolished terraces into the vertical city.</p>

<h2>What Went Wrong</h2>

<p>The social thesis proved incorrect, for reasons that had little to do with the architecture itself. Lifts broke down and were not repaired. Heating systems failed. Maintenance budgets, always inadequate, were cut further during the 1970s fiscal crises. The buildings that appeared in Housing Ministry brochures as models of the future became, within a single political generation, symbols of everything the welfare state had promised and failed to deliver.</p>

<p>Erno Goldfinger, architect of Trellick Tower, reportedly moved into the building himself when tenants complained about conditions. Whether this improved anything is debatable. What it demonstrates is a quality that the current discourse about brutalist housing rarely acknowledges: the architects believed in what they were making.</p>

<h2>The Persistence of the Form</h2>

<p>What survives the demolition cycle is image. When Robin Hood Gardens came down in 2017, its façade panels were salvaged by the Victoria and Albert Museum. The building's physical substance was destroyed, but its formal presence was preserved as cultural artefact. This is what happens to unfashionable architecture that does not quite achieve the status of ruin: it becomes specimen.</p>

<p>For a generation that did not grow up in these buildings, brutalist housing occupies a position in the imagination that has less to do with inhabitation than with photography. The concrete texture renders well. The scale is cinematographic. Drone photography has given the deck-access walkway a compositional clarity that the ground-level tenant never experienced.</p>

<p>Whether this photographic afterlife constitutes appreciation or appropriation is a question that the discipline of architecture has not fully resolved.</p>
		`
	},
	{
		slug: 'park-hill-grade-ii-star',
		title: 'Park Hill: From Slum Clearance to Grade II*',
		subtitle: 'Sheffield\'s deck-access colossus and the contested politics of heritage listing.',
		author: 'James Fairweather',
		authorRole: 'Contributing Writer',
		date: '2025-05-28',
		dateFormatted: 'May 28, 2025',
		readTime: 9,
		category: 'History',
		featured: false,
		excerpt:
			'In 1998, English Heritage listed Park Hill at Grade II* — the highest category for a post-war structure at that time. The decision was not without controversy.',
		coverImage:
			'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
		coverAlt: 'Colourful facade panels on a large housing block',
		body: `
<p>In 1998, English Heritage listed Park Hill at Grade II* — the highest category for a post-war structure at that time. The building had been substantially empty for years. Its lifts did not work. Its walkways, the "streets in the sky" that Jack Lynn and Ivor Smith had designed to carry the social life of the demolished terraces into the air, were used primarily by people who had nowhere else to go.</p>

<p>The listing was contested. Sheffield City Council, which owned the building, had been planning demolition. The architects who had designed it were largely absent from the debate. One of them, Jack Lynn, had died in 1991. Ivor Smith, still living, expressed reservations about conservation that preserved the structure but altered its social purpose.</p>

<h2>The Urban Splash Intervention</h2>

<p>Regeneration came in the form of Urban Splash, the Manchester-based developer known for its work converting industrial buildings. Their approach to Park Hill was architecturally radical. They retained the concrete frame — a listed structure, it could not be demolished — but replaced the façade panels with coloured aluminium cladding in a palette designed by Studio Egret West. The result is a building that is unmistakably Park Hill and yet visually unrecognisable from its listed photographs.</p>

<p>The Phase 1 flats, released from 2013, sold. The market had changed; the same city that had abandoned the building's original tenants was now willing to pay significant sums to live in a "heritage" structure in a central location with good transport links.</p>

<h2>The Question of Use</h2>

<p>What the Park Hill story demonstrates is that heritage listing does not necessarily preserve the social function of a building, only its physical form. The deck-access walkways remain; the residents who used them in 1960 have long since dispersed, their successors unable to afford the rents that the regenerated building commands.</p>

<p>Whether this constitutes successful conservation depends on what you believe conservation is for.</p>
		`
	},
	{
		slug: 'habitat-67-modular-dream',
		title: 'Habitat 67 and the Modular Dream',
		subtitle: 'Safdie\'s thesis project became an icon. It never became a model.',
		author: 'Vera Okonkwo',
		authorRole: 'Senior Editor',
		date: '2025-05-10',
		dateFormatted: 'May 10, 2025',
		readTime: 8,
		category: 'Criticism',
		featured: false,
		excerpt:
			'Moshe Safdie designed Habitat 67 as a demonstration that prefabricated concrete modules could produce dignified, affordable housing at urban scale. It produced one of the most expensive addresses in Montreal.',
		coverImage:
			'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80',
		coverAlt: 'Stacked concrete module housing from below',
		body: `
<p>Moshe Safdie designed Habitat 67 as a demonstration — specifically, as his McGill University thesis — that prefabricated concrete modules could produce dignified, affordable housing at urban scale. Built for Expo 67 in Montreal, the building consists of 354 identical prefabricated concrete boxes stacked and interconnected to create 146 apartments of varying sizes. Each apartment has a private roof garden formed by the top surface of the module below it.</p>

<p>The building was, by any technical measure, a success. It demonstrated that modular construction could achieve spatial complexity. It demonstrated that high-density housing could provide outdoor space to every unit. It demonstrated that prefabrication could produce a visually distinctive building that did not read as repetitive despite its structural repetition.</p>

<h2>The Cost Problem</h2>

<p>What it did not demonstrate was affordability. The original projected cost per unit was $22,000; the actual cost was closer to $85,000, in 1967 dollars. The prefabrication that was supposed to reduce costs instead generated them: each module required its own network of services, the stacking required complex structural engineering, and the system could not achieve the economies of scale that made prefabrication economical for simpler building types.</p>

<p>Habitat 67 was sold as condominiums in 1987. The units, originally intended as affordable housing, now sell for several million dollars each. The building is a protected heritage site. Its waiting list for purchase is long.</p>

<h2>The Model That Wasn't</h2>

<p>The tragedy of Habitat 67 — if it is a tragedy — is that the technical demonstration was real but the social premise was wrong. The building proved that modular concrete construction could create good housing. It did not prove that it could create affordable housing, which was the premise on which the demonstration rested.</p>

<p>Several architects have attempted to apply the Habitat principle at other scales and in other cities. None have achieved the same cost reductions that conventional construction already provides. The modular dream persists in architectural imagination precisely because the building itself is so convincing as image and so impractical as model.</p>
		`
	},
	{
		slug: 'boston-city-hall-deliberate-monument',
		title: 'Boston City Hall: A Deliberate Monument',
		subtitle: 'Kallmann McKinnell and Wood designed a building that was meant to intimidate. It succeeded.',
		author: 'Priya Shetty',
		authorRole: 'Architecture Critic',
		date: '2025-04-22',
		dateFormatted: 'April 22, 2025',
		readTime: 7,
		category: 'Criticism',
		featured: false,
		excerpt:
			'Boston City Hall has consistently appeared at the top of "ugliest buildings in America" lists. It has also been described by critics as one of the most important public buildings constructed in the United States since the war.',
		coverImage:
			'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80',
		coverAlt: 'Brutalist civic building with heavy concrete overhang',
		body: `
<p>Boston City Hall has consistently appeared at the top of "ugliest buildings in America" lists since such lists began being compiled. It has also been described, by critics whose opinions are not usually dismissed, as one of the most important public buildings constructed in the United States since the Second World War.</p>

<p>Both assessments may be correct.</p>

<h2>The Competition</h2>

<p>The building was the result of an open design competition held in 1962. Kallmann McKinnell and Wood's submission was selected from 256 entries. The brief asked for a civic presence that would anchor Government Center, a new urban renewal district replacing the demolished Scollay Square. The architects provided that presence; whether it was the right kind is a question that has not been settled in sixty years.</p>

<p>The building sits on a vast brick plaza that urban designers have spent decades trying to animate. The plaza is the wrong scale for human activity: too large for the foot traffic that passes through it, too flat to create the spatial variety that would make it usable as public space. In winter, the wind off the harbor makes it inhospitable. The building itself overhangs the plaza in a way that creates deep shadows and, in certain conditions, increases the wind speed at ground level.</p>

<h2>Interior Quality</h2>

<p>Interiors tell a different story. The main hall is a sequence of spaces of genuine civic dignity. Light enters through the clerestory windows at unexpected angles. The concrete is raw but carefully detailed. The building does what a civic building is supposed to do: it makes you feel that you have entered a space designated for public business, distinct from commerce, distinct from private life.</p>

<p>The problem is that most people experience City Hall from its plaza, not from inside. A building that is experienced primarily as a facade and a shadow has a particular kind of failure baked in, regardless of what lies behind the facade.</p>
		`
	}
];

export function getArticle(slug: string): Article | undefined {
	return articles.find((a) => a.slug === slug);
}
