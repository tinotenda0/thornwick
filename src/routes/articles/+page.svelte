<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const { articles } = data;

	onMount(() => {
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
			{ threshold: 0.08 }
		);
		reveals.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<title>Articles — Thornwick Architecture Review</title>
	<meta
		name="description"
		content="Essays, histories, and criticism on brutalist and modernist architecture. The Thornwick archive."
	/>
	<meta property="og:title" content="Articles — Thornwick Architecture Review" />
	<meta
		property="og:description"
		content="Essays, histories, and criticism on brutalist and modernist architecture."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://thornwick.review/articles" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="page-articles">
	<!-- Page header: asymmetric weight contrast -->
	<header class="articles-header">
		<div class="container">
			<div class="header-inner">
				<div class="header-left">
					<p class="eyebrow">Archive</p>
					<h1 class="display header-title">
						Essays &<br />Criticism
					</h1>
				</div>
				<div class="header-right">
					<p class="header-desc">
						{articles.length} pieces on the buildings others dismiss, the architects others forget,
						and the politics that decided what got built and what got torn down.
					</p>
				</div>
			</div>
		</div>
	</header>

	<hr class="divider" />

	<!-- Article grid: hierarchy (1 large + smaller) -->
	<main class="container articles-main" id="articles-list">
		<!-- First article — large treatment -->
		{#if articles[0]}
			<article class="article-featured reveal">
				<a href="/articles/{articles[0].slug}" class="article-img-link" tabindex="-1" aria-hidden="true">
					<div class="article-featured-img">
						<img
							src={articles[0].coverImage}
							alt={articles[0].coverAlt}
							width="1200"
							height="630"
							loading="eager"
						/>
					</div>
				</a>
				<div class="article-featured-body">
					<div class="article-meta-row">
						<span class="badge badge-accent">{articles[0].category}</span>
						<span class="mono text-subtle" style="font-size:0.75rem">{articles[0].readTime} min read</span>
					</div>
					<a href="/articles/{articles[0].slug}">
						<h2 class="heading article-featured-title">{articles[0].title}</h2>
					</a>
					<p class="article-featured-excerpt">{articles[0].excerpt}</p>
					<div class="article-featured-footer">
						<span class="text-subtle" style="font-size:0.8125rem">{articles[0].author} · {articles[0].dateFormatted}</span>
						<a href="/articles/{articles[0].slug}" class="btn btn-primary" style="font-size:0.8125rem; padding:0.5rem 1.25rem">
							Read now
						</a>
					</div>
				</div>
			</article>
		{/if}

		<!-- Remaining articles — list rows -->
		<div class="article-list" role="list">
			{#each articles.slice(1) as article, i}
				<article class="article-row reveal" style="transition-delay:{i * 60}ms" role="listitem">
					<a href="/articles/{article.slug}" class="article-row-link">
						<div class="article-row-thumb">
							<img
								src={article.coverImage}
								alt={article.coverAlt}
								width="300"
								height="180"
								loading="lazy"
							/>
						</div>
						<div class="article-row-body">
							<div class="article-meta-row">
								<span class="badge">{article.category}</span>
								<span class="mono text-subtle" style="font-size:0.75rem">{article.readTime} min</span>
							</div>
							<h2 class="article-row-title">{article.title}</h2>
							<p class="article-row-excerpt text-muted">{article.excerpt}</p>
							<p class="text-subtle" style="font-size:0.75rem; margin-top:0.75rem">{article.author} · {article.dateFormatted}</p>
						</div>
						<div class="article-row-arrow" aria-hidden="true">
							<svg width="18" height="18" viewBox="0 0 18 18" fill="none">
								<path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
							</svg>
						</div>
					</a>
				</article>
			{/each}
		</div>
	</main>
</div>

<style>
	.page-articles {
		padding-top: 5rem;
	}

	/* Header */
	.articles-header {
		padding-block: clamp(3rem, 6vw, 5rem);
	}
	.header-inner {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
	}
	@media (min-width: 768px) {
		.header-inner {
			grid-template-columns: 3fr 2fr;
			align-items: end;
			gap: 4rem;
		}
	}
	.header-title {
		font-size: clamp(3rem, 8vw, 6rem);
		margin-top: 0.75rem;
	}
	.header-desc {
		font-size: 1rem;
		line-height: 1.7;
		color: var(--color-text-muted);
		max-width: 42ch;
	}

	/* Main content */
	.articles-main {
		padding-block: clamp(3rem, 6vw, 4rem);
	}

	/* Featured article */
	.article-featured {
		display: grid;
		grid-template-columns: 1fr;
		gap: 2rem;
		margin-bottom: 3rem;
		padding-bottom: 3rem;
		border-bottom: 1px solid var(--color-border-subtle);
	}
	@media (min-width: 768px) {
		.article-featured {
			grid-template-columns: 3fr 2fr;
			align-items: start;
		}
	}

	.article-img-link { display: block; text-decoration: none; }
	.article-featured-img {
		aspect-ratio: 16/9;
		border-radius: var(--radius);
		overflow: hidden;
	}
	.article-featured-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
	}
	.article-featured:hover .article-featured-img img { transform: scale(1.03); }

	.article-featured-body {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding-top: 0.5rem;
	}

	.article-meta-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	.article-featured-title {
		font-size: clamp(1.5rem, 3vw, 2.25rem);
		color: var(--color-text);
		transition: color 150ms ease;
	}
	.article-featured:hover .article-featured-title { color: var(--color-accent); }

	.article-featured-excerpt {
		font-size: 0.9375rem;
		line-height: 1.7;
		color: var(--color-text-muted);
		flex: 1;
	}

	.article-featured-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-top: auto;
	}

	/* Article list rows */
	.article-list {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.article-row {
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.article-row-link {
		display: flex;
		align-items: flex-start;
		gap: 1.5rem;
		padding: 1.75rem 0;
		text-decoration: none;
		transition: padding-left 200ms ease;
	}
	.article-row-link:hover { padding-left: 0.5rem; }

	.article-row-thumb {
		width: 120px;
		height: 80px;
		border-radius: var(--radius);
		overflow: hidden;
		flex-shrink: 0;
	}
	.article-row-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 300ms ease;
	}
	.article-row-link:hover .article-row-thumb img { transform: scale(1.05); }

	@media (max-width: 479px) {
		.article-row-thumb { display: none; }
	}

	.article-row-body {
		flex: 1;
		min-width: 0;
	}

	.article-row-title {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(1rem, 2vw, 1.25rem);
		line-height: 1.2;
		letter-spacing: -0.02em;
		color: var(--color-text);
		transition: color 150ms ease;
		margin: 0.5rem 0;
	}
	.article-row-link:hover .article-row-title { color: var(--color-accent); }

	.article-row-excerpt {
		font-size: 0.875rem;
		line-height: 1.6;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.article-row-arrow {
		color: var(--color-text-subtle);
		flex-shrink: 0;
		align-self: center;
		transition: transform 200ms ease, color 150ms ease;
	}
	.article-row-link:hover .article-row-arrow {
		transform: translateX(4px);
		color: var(--color-accent);
	}
</style>
