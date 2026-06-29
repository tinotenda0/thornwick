<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const { featuredArticle, latestArticles, spotlightBuildings } = data;

	const siteUrl = 'https://thornwick.review';

	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: 'Thornwick Architecture Review',
		description:
			'Architecture criticism for those who stay when others look away. Essays, histories, and criticism on brutalist and modernist buildings.',
		url: siteUrl,
		publisher: {
			'@type': 'Organization',
			name: 'Thornwick',
			url: siteUrl
		}
	});

	onMount(() => {
		// Scroll reveal using IntersectionObserver (MI 4)
		const reveals = document.querySelectorAll('.reveal');
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 }
		);
		reveals.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<title>Thornwick Architecture Review — Concrete, Contested, Considered</title>
	<meta
		name="description"
		content="Architecture criticism for those who stay when others look away. Essays, histories, and criticism on brutalist and modernist buildings."
	/>
	<meta property="og:title" content="Thornwick Architecture Review" />
	<meta
		property="og:description"
		content="Essays, histories, and criticism on brutalist and modernist buildings."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl} />
	<meta property="og:image" content="{siteUrl}/og-home.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Thornwick Architecture Review" />
	<meta
		name="twitter:description"
		content="Architecture criticism for those who stay when others look away."
	/>
	<!-- JSON-LD structured data -->
	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<!-- ── HERO: Pattern 1 — Editorial Single Word ─────────────── -->
<section class="hero" aria-label="Hero">
	<!-- Noise texture overlay — mandatory visual atmosphere rule 1 -->
	<div class="hero-noise" aria-hidden="true"></div>

	<!-- Dot grid background -->
	<div class="hero-grid" aria-hidden="true"></div>

	<!-- Photography bleeding from right -->
	<div class="hero-image" aria-hidden="true">
		<img
			src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=85"
			alt=""
			width="1400"
			height="900"
			fetchpriority="high"
		/>
	</div>

	<!-- Content -->
	<div class="container hero-content">
		<div class="hero-inner">
			<p class="hero-kicker">Architecture Review</p>

			<h1 class="hero-word" aria-label="Brutalism">BRUTALISM.</h1>

			<p class="hero-sub">
				Architecture for those<br />who stay when others look away.
			</p>

			<a href="/articles" class="hero-cta">
				Explore the archive
				<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
					<path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</a>
		</div>
	</div>

	<!-- Scroll hint -->
	<div class="scroll-hint" aria-hidden="true">
		<div class="scroll-line"></div>
	</div>
</section>

<!-- ── FEATURED ARTICLE: asymmetric 70/30 split ────────────── -->
<section class="section-featured" aria-labelledby="featured-label">
	<div class="container">
		<div class="featured-split">
			<!-- Left: 70% — the argument -->
			<div class="featured-main reveal">
				<a href="/articles/{featuredArticle.slug}" class="featured-link" tabindex="-1" aria-hidden="true">
					<div class="featured-cover">
						<img
							src={featuredArticle.coverImage}
							alt={featuredArticle.coverAlt}
							width="900"
							height="540"
							loading="lazy"
						/>
					</div>
				</a>
				<div class="featured-body">
					<a href="/articles/{featuredArticle.slug}" class="featured-title-link">
						<h2 class="featured-title heading">{featuredArticle.title}</h2>
					</a>
					<p class="featured-excerpt">{featuredArticle.excerpt}</p>
					<a href="/articles/{featuredArticle.slug}" class="btn btn-ghost featured-btn">
						Read the essay
						<svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
							<path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
					</a>
				</div>
			</div>

			<!-- Right: 30% — the evidence -->
			<aside class="featured-meta reveal" aria-label="Article details">
				<div class="meta-label eyebrow" id="featured-label">Featured essay</div>
				<dl class="meta-list">
					<div class="meta-row">
						<dt class="meta-key">Author</dt>
						<dd class="meta-val">{featuredArticle.author}</dd>
					</div>
					<div class="meta-row">
						<dt class="meta-key">Published</dt>
						<dd class="meta-val">{featuredArticle.dateFormatted}</dd>
					</div>
					<div class="meta-row">
						<dt class="meta-key">Read time</dt>
						<dd class="meta-val mono">{featuredArticle.readTime} min</dd>
					</div>
					<div class="meta-row">
						<dt class="meta-key">Category</dt>
						<dd class="meta-val"><span class="badge badge-accent">{featuredArticle.category}</span></dd>
					</div>
				</dl>
				<p class="meta-subtitle">{featuredArticle.subtitle}</p>
			</aside>
		</div>
	</div>
</section>

<!-- ── PULL QUOTE: full-bleed typography-only section ─────── -->
<section class="section-quote" aria-label="Editorial quote">
	<div class="container">
		<div class="quote-inner reveal">
			<blockquote class="pull-quote">
				<p>
					"The buildings that failed<br />
					were not the architecture.<br />
					The politics failed."
				</p>
				<footer class="quote-attribution">
					<cite>Ivor Smith, architect of Park Hill</cite>
				</footer>
			</blockquote>
		</div>
	</div>
</section>

<!-- ── BUILDINGS BENTO: asymmetric tile grid ──────────────── -->
<section class="section-buildings" aria-labelledby="buildings-heading">
	<div class="container">
		<div class="buildings-header reveal">
			<h2 class="heading" id="buildings-heading">The Archive</h2>
			<a href="/buildings" class="btn btn-ghost" style="margin-left: auto">All buildings</a>
		</div>

		<div class="bento-grid" aria-label="Building spotlight">
			{#each spotlightBuildings as building, i}
				<article
					class="bento-card {i === 0 ? 'bento-large' : 'bento-small'} reveal"
					style="transition-delay: {i * 80}ms"
				>
					<a href="/buildings/{building.slug}" class="bento-link" aria-label={building.name}>
						<div class="bento-img">
							<img
								src={building.image}
								alt={building.imageAlt}
								width="800"
								height="500"
								loading="lazy"
							/>
						</div>
						<div class="bento-body">
							<span class="badge {building.status === 'demolished' ? '' : building.status === 'threatened' ? 'badge-accent' : ''}">{building.status}</span>
							<h3 class="bento-name">{building.name}</h3>
							<p class="bento-meta mono">{building.architect} · {building.year}</p>
						</div>
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ── LATEST ARTICLES: editorial list ───────────────────── -->
<section class="section-latest" aria-labelledby="latest-heading">
	<div class="container">
		<div class="latest-header reveal">
			<h2 class="heading" id="latest-heading">Recent Writing</h2>
		</div>
		<div class="latest-list" role="list">
			{#each latestArticles as article, i}
				<article
					class="latest-item reveal"
					style="transition-delay: {i * 60}ms"
					role="listitem"
				>
					<a href="/articles/{article.slug}" class="latest-link">
						<div class="latest-text">
							<span class="badge">{article.category}</span>
							<h3 class="latest-title">{article.title}</h3>
							<p class="latest-excerpt text-muted">{article.excerpt}</p>
						</div>
						<div class="latest-meta">
							<span class="mono text-subtle" style="font-size:0.75rem">{article.readTime} min</span>
							<span class="latest-arrow" aria-hidden="true">
								<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
									<path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
								</svg>
							</span>
						</div>
					</a>
				</article>
			{/each}
		</div>
		<div class="latest-cta reveal">
			<a href="/articles" class="btn btn-ghost">View all articles</a>
		</div>
	</div>
</section>

<style>
	/* ── Hero ─────────────────────────────────────────────── */
	.hero {
		position: relative;
		min-height: 100dvh;
		display: flex;
		align-items: center;
		overflow: hidden;
		background: var(--color-bg);
	}

	.hero-noise {
		position: fixed;
		inset: 0;
		z-index: 60;
		pointer-events: none;
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
		opacity: 0.03;
	}

	.hero-grid {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background-image: radial-gradient(circle, oklch(22% 0.02 35) 1px, transparent 1px);
		background-size: 28px 28px;
		opacity: 0.6;
	}

	/* Photography bleeds from right — Pattern 1 */
	.hero-image {
		position: absolute;
		right: 0;
		top: 0;
		height: 100%;
		width: 55%;
		pointer-events: none;
	}
	.hero-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
		mask-image: linear-gradient(to right, transparent 0%, oklch(0% 0 0) 40%);
		-webkit-mask-image: linear-gradient(to right, transparent 0%, oklch(0% 0 0) 40%);
		opacity: 0.55;
	}

	@media (max-width: 767px) {
		.hero-image {
			width: 100%;
			opacity: 0.3;
			mask-image: linear-gradient(to bottom, transparent 0%, oklch(0% 0 0) 20%, oklch(0% 0 0) 60%, transparent 100%);
			-webkit-mask-image: linear-gradient(to bottom, transparent 0%, oklch(0% 0 0) 20%, oklch(0% 0 0) 60%, transparent 100%);
		}
	}

	.hero-content {
		position: relative;
		z-index: 10;
		padding-top: 7rem;
		padding-bottom: 5rem;
	}

	.hero-inner {
		max-width: 52%;
	}
	@media (max-width: 767px) {
		.hero-inner { max-width: 100%; }
	}

	.hero-kicker {
		font-family: var(--font-body);
		font-size: 0.6875rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-accent);
		margin-bottom: 1.25rem;
	}

	/* THE WORD — signature move */
	.hero-word {
		font-family: var(--font-display);
		font-weight: 900;
		line-height: 0.9;
		letter-spacing: -0.03em;
		color: var(--color-text);
		font-size: clamp(5rem, 16vw, 13rem);
		margin-bottom: 2rem;
	}

	.hero-sub {
		font-family: var(--font-body);
		font-weight: 300;
		font-size: clamp(1rem, 2.5vw, 1.375rem);
		line-height: 1.6;
		color: var(--color-text-muted);
		margin-bottom: 2.5rem;
		max-width: 32ch;
	}

	.hero-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-body);
		font-size: 0.9375rem;
		font-weight: 500;
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color 150ms ease, gap 150ms ease;
	}
	.hero-cta:hover {
		color: var(--color-text);
		gap: 0.75rem;
	}

	/* Scroll hint */
	.scroll-hint {
		position: absolute;
		bottom: 2rem;
		left: 50%;
		transform: translateX(-50%);
		z-index: 10;
	}
	.scroll-line {
		width: 1px;
		height: 60px;
		background: linear-gradient(to bottom, var(--color-text-muted), transparent);
		margin: 0 auto;
		animation: scroll-fade 2s ease infinite;
	}
	@keyframes scroll-fade {
		0%, 100% { opacity: 0.3; transform: scaleY(1); }
		50% { opacity: 0.8; transform: scaleY(1.1); }
	}
	@media (prefers-reduced-motion: reduce) {
		.scroll-line { animation: none; opacity: 0.4; }
	}

	/* ── Featured Section ─────────────────────────────────── */
	.section-featured {
		padding-block: var(--section-py);
		border-top: 1px solid var(--color-border-subtle);
	}

	.featured-split {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
	}
	@media (min-width: 768px) {
		.featured-split {
			grid-template-columns: 2fr 1fr;
			gap: 4rem;
			align-items: start;
		}
	}

	.featured-cover {
		border-radius: var(--radius);
		overflow: hidden;
		margin-bottom: 2rem;
		aspect-ratio: 16/9;
	}
	.featured-cover img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
	}
	.featured-main:hover .featured-cover img {
		transform: scale(1.03);
	}

	.featured-title-link { text-decoration: none; }
	.featured-title {
		font-size: clamp(1.75rem, 3.5vw, 2.75rem);
		color: var(--color-text);
		margin-bottom: 1rem;
		transition: color 150ms ease;
	}
	.featured-title-link:hover .featured-title { color: var(--color-accent); }

	.featured-excerpt {
		font-size: 1rem;
		line-height: 1.7;
		color: var(--color-text-muted);
		margin-bottom: 1.5rem;
		max-width: 65ch;
	}

	.featured-link { text-decoration: none; display: block; }
	.featured-btn { font-size: 0.8125rem; }

	.featured-meta {
		padding-top: 1rem;
	}
	@media (min-width: 768px) {
		.featured-meta {
			padding-top: 0;
			border-top: none;
			border-left: 1px solid var(--color-border-subtle);
			padding-left: 3rem;
		}
	}

	.meta-label {
		margin-bottom: 1.5rem;
	}
	.meta-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.875rem;
		margin-bottom: 1.5rem;
	}
	.meta-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding-bottom: 0.875rem;
		border-bottom: 1px solid var(--color-border-subtle);
		font-size: 0.8125rem;
	}
	.meta-key {
		color: var(--color-text-subtle);
		font-weight: 400;
		flex-shrink: 0;
	}
	.meta-val {
		color: var(--color-text);
		text-align: right;
	}
	.meta-subtitle {
		font-size: 0.875rem;
		line-height: 1.6;
		color: var(--color-text-muted);
		font-style: italic;
	}

	/* ── Pull Quote ───────────────────────────────────────── */
	.section-quote {
		background: var(--color-surface);
		padding-block: clamp(4rem, 10vw, 8rem);
		border-block: 1px solid var(--color-border-subtle);
	}

	.quote-inner {
		max-width: 48rem;
		margin: 0 auto;
		text-align: center;
	}

	.pull-quote p {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(1.875rem, 5vw, 3.5rem);
		line-height: 1.15;
		letter-spacing: -0.025em;
		color: var(--color-text);
		margin-bottom: 1.5rem;
	}
	.quote-attribution {
		margin-top: 0;
	}
	.quote-attribution cite {
		font-style: normal;
		font-size: 0.8125rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-accent);
	}

	/* ── Buildings Bento ─────────────────────────────────── */
	.section-buildings {
		padding-block: var(--section-py);
	}

	.buildings-header {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.bento-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}
	@media (min-width: 640px) {
		.bento-grid {
			grid-template-columns: 2fr 1fr;
		}
		.bento-large { grid-column: span 2; }
	}
	@media (min-width: 1024px) {
		.bento-grid {
			grid-template-columns: 2fr 1fr 1fr;
		}
		.bento-large { grid-column: span 1; }
	}

	.bento-card {
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius);
		overflow: hidden;
	}
	.bento-card:hover {
		border-color: var(--color-border);
	}

	.bento-link {
		display: flex;
		flex-direction: column;
		height: 100%;
		text-decoration: none;
	}

	.bento-img {
		aspect-ratio: 4/3;
		overflow: hidden;
	}
	.bento-large .bento-img { aspect-ratio: 16/9; }

	.bento-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
	}
	.bento-card:hover .bento-img img { transform: scale(1.04); }

	.bento-body {
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		flex: 1;
	}

	.bento-name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(1.125rem, 2vw, 1.375rem);
		line-height: 1.15;
		color: var(--color-text);
		letter-spacing: -0.02em;
		margin-top: 0.25rem;
	}
	.bento-card:hover .bento-name { color: var(--color-accent); }

	.bento-meta {
		font-size: 0.75rem;
		color: var(--color-text-subtle);
		margin-top: auto;
	}

	/* ── Latest Articles ──────────────────────────────────── */
	.section-latest {
		padding-block: var(--section-py);
		border-top: 1px solid var(--color-border-subtle);
		background: var(--color-surface-subtle);
	}

	.latest-header {
		margin-bottom: 2rem;
	}

	.latest-list {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.latest-item {
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.latest-link {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 2rem;
		padding: 1.5rem 0;
		text-decoration: none;
		transition: padding-left 200ms ease;
	}
	.latest-link:hover { padding-left: 0.5rem; }

	.latest-text {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.latest-title {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(1rem, 2vw, 1.25rem);
		line-height: 1.2;
		color: var(--color-text);
		letter-spacing: -0.02em;
		transition: color 150ms ease;
	}
	.latest-link:hover .latest-title { color: var(--color-accent); }

	.latest-excerpt {
		font-size: 0.875rem;
		line-height: 1.6;
		max-width: 65ch;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.latest-meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.5rem;
		flex-shrink: 0;
	}

	.latest-arrow {
		color: var(--color-text-subtle);
		transition: transform 200ms ease, color 150ms ease;
	}
	.latest-link:hover .latest-arrow {
		transform: translateX(4px);
		color: var(--color-accent);
	}

	.latest-cta {
		margin-top: 2rem;
	}
</style>
