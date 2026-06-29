<script lang="ts">
	// INTENTIONAL BUG: No <svelte:head> on this page — missing metadata entirely.
	// Orino should flag: missing title, description, and all OG tags on article detail pages.
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const { article } = data;
</script>

<div class="page-article">
	<div class="container">
		<!-- Article header -->
		<header class="article-header">
			<div class="article-header-meta">
				<span class="badge badge-accent">{article.category}</span>
				<span class="mono text-subtle" style="font-size:0.75rem">{article.readTime} min read</span>
			</div>

			<h1 class="display article-title">{article.title}</h1>
			<p class="article-subtitle">{article.subtitle}</p>

			<div class="article-byline">
				<div class="byline-avatar" aria-hidden="true">{article.author[0]}</div>
				<div>
					<p class="byline-name">{article.author}</p>
					<p class="byline-role text-subtle" style="font-size:0.75rem">{article.authorRole} · {article.dateFormatted}</p>
				</div>
			</div>
		</header>

		<!-- Cover image -->
		<div class="article-cover">
			<img
				src={article.coverImage}
				alt={article.coverAlt}
				width="1200"
				height="630"
				loading="eager"
			/>
		</div>

		<!-- Article body -->
		<div class="article-body prose">
			{@html article.body}
		</div>

		<!-- Back link -->
		<div class="article-back">
			<a href="/articles" class="btn btn-ghost">
				<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
					<path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
				Back to articles
			</a>
		</div>
	</div>
</div>

<style>
	.page-article {
		padding-top: 7rem;
		padding-bottom: 4rem;
	}

	.article-header {
		max-width: 720px;
		margin-bottom: 3rem;
	}

	.article-header-meta {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1.5rem;
	}

	.article-title {
		font-size: clamp(2rem, 5vw, 3.5rem);
		margin-bottom: 1rem;
		color: var(--color-text);
	}

	.article-subtitle {
		font-size: 1.125rem;
		line-height: 1.6;
		color: var(--color-text-muted);
		margin-bottom: 2rem;
		font-weight: 300;
		font-style: italic;
		max-width: 60ch;
	}

	.article-byline {
		display: flex;
		align-items: center;
		gap: 0.875rem;
	}
	.byline-avatar {
		width: 40px;
		height: 40px;
		border-radius: 9999px;
		background: var(--color-accent-dim);
		border: 1px solid var(--color-accent);
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1rem;
		color: var(--color-accent);
		flex-shrink: 0;
	}
	.byline-name {
		font-weight: 600;
		font-size: 0.9375rem;
		color: var(--color-text);
	}

	.article-cover {
		aspect-ratio: 16/9;
		border-radius: var(--radius);
		overflow: hidden;
		margin-bottom: 3rem;
	}
	.article-cover img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Prose styles */
	.article-body {
		max-width: 68ch;
	}

	.article-body :global(p) {
		font-size: 1.0625rem;
		line-height: 1.75;
		color: var(--color-text-muted);
		margin-bottom: 1.5rem;
	}
	.article-body :global(h2) {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(1.375rem, 2.5vw, 1.75rem);
		letter-spacing: -0.02em;
		color: var(--color-text);
		margin: 3rem 0 1rem;
	}
	.article-body :global(strong) {
		color: var(--color-text);
		font-weight: 600;
	}

	.article-back {
		margin-top: 4rem;
		padding-top: 2rem;
		border-top: 1px solid var(--color-border-subtle);
	}
</style>
