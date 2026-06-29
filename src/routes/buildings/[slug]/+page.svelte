<script lang="ts">
	// INTENTIONAL BUG: No +page.server.ts for this dynamic route.
	// Data is imported directly on the client — no server-side data loading.
	// Orino should flag: dynamic routes should use +page.server.ts for data fetching,
	// proper 404 handling, and SEO (server-rendered meta tags).
	import { page } from '$app/state';
	import { buildings } from '$lib/data/buildings';

	// No +page.server.ts — slug read from page state directly (client-side only)
	const building = $derived(buildings.find((b) => b.slug === page.params.slug));
</script>

<svelte:head>
	{#if building}
		<title>{building.name} — Thornwick Architecture Review</title>
		<meta name="description" content={building.description} />
		<meta property="og:title" content="{building.name} — Thornwick Architecture Review" />
		<meta property="og:description" content={building.description} />
		<meta property="og:type" content="article" />
		<meta property="og:url" content="https://thornwick.review/buildings/{building.slug}" />
		<meta property="og:image" content={building.image} />
		<meta name="twitter:card" content="summary_large_image" />
	{:else}
		<title>Building Not Found — Thornwick Architecture Review</title>
	{/if}
</svelte:head>

{#if building}
	<div class="page-building">
		<div class="building-hero">
			<img
				src={building.image}
				alt={building.imageAlt}
				width="1200"
				height="630"
				loading="eager"
				class="building-hero-img"
			/>
			<div class="building-hero-overlay" aria-hidden="true"></div>
		</div>

		<div class="container building-content">
			<div class="building-grid">
				<!-- Left: building body -->
				<div class="building-main">
					<header class="building-header">
						<div class="building-header-meta">
							<span class="badge {building.status === 'threatened' ? 'badge-accent' : building.status === 'demolished' ? 'badge-demolished' : ''}">
								{building.status.charAt(0).toUpperCase() + building.status.slice(1)}
							</span>
							<span class="badge">{building.style}</span>
						</div>
						<h1 class="display building-page-title">{building.name}</h1>
						<p class="building-architect-name">{building.architect}</p>
					</header>

					<div class="building-description">
						<p>{building.description}</p>
					</div>

					<a href="/buildings" class="btn btn-ghost back-btn">
						<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
							<path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
						</svg>
						All buildings
					</a>
				</div>

				<!-- Right: data table -->
				<aside class="building-data" aria-label="Building specifications">
					<h2 class="building-data-title eyebrow">Specifications</h2>
					<dl class="spec-list">
						<div class="spec-row">
							<dt class="spec-key">Architect</dt>
							<dd class="spec-val">{building.architect}</dd>
						</div>
						<div class="spec-row">
							<dt class="spec-key">Completed</dt>
							<dd class="spec-val mono">{building.year}</dd>
						</div>
						<div class="spec-row">
							<dt class="spec-key">Location</dt>
							<dd class="spec-val">{building.location}</dd>
						</div>
						<div class="spec-row">
							<dt class="spec-key">Country</dt>
							<dd class="spec-val">{building.country}</dd>
						</div>
						<div class="spec-row">
							<dt class="spec-key">Style</dt>
							<dd class="spec-val">{building.style}</dd>
						</div>
						<div class="spec-row">
							<dt class="spec-key">Status</dt>
							<dd class="spec-val">{building.status}</dd>
						</div>
						{#if building.floors}
							<div class="spec-row">
								<dt class="spec-key">Floors</dt>
								<dd class="spec-val mono">{building.floors}</dd>
							</div>
						{/if}
						{#if building.units}
							<div class="spec-row">
								<dt class="spec-key">Units</dt>
								<dd class="spec-val mono">{building.units}</dd>
							</div>
						{/if}
						{#if building.coordinates}
							<div class="spec-row">
								<dt class="spec-key">Coordinates</dt>
								<dd class="spec-val mono" style="font-size:0.75rem">{building.coordinates}</dd>
							</div>
						{/if}
					</dl>
				</aside>
			</div>
		</div>
	</div>
{:else}
	<div class="page-not-found">
		<div class="container">
			<h1 class="display" style="font-size:clamp(3rem,8vw,6rem)">404</h1>
			<p class="text-muted" style="margin-top:1rem">Building not found in the archive.</p>
			<a href="/buildings" class="btn btn-ghost" style="margin-top:2rem">Back to buildings</a>
		</div>
	</div>
{/if}

<style>
	.page-building {
		padding-top: 5rem;
	}

	.building-hero {
		position: relative;
		aspect-ratio: 21/9;
		overflow: hidden;
		max-height: 55vh;
	}
	.building-hero-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}
	.building-hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to bottom, transparent 40%, var(--color-bg) 100%);
	}

	.building-content {
		padding-block: 3rem 5rem;
	}

	.building-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
	}
	@media (min-width: 768px) {
		.building-grid {
			grid-template-columns: 2fr 1fr;
			gap: 4rem;
			align-items: start;
		}
	}

	.building-header {
		margin-bottom: 2rem;
	}
	.building-header-meta {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1.25rem;
	}
	.building-page-title {
		font-size: clamp(2.5rem, 6vw, 4.5rem);
		color: var(--color-text);
		margin-bottom: 0.5rem;
	}
	.building-architect-name {
		font-size: 1rem;
		color: var(--color-text-muted);
		font-weight: 300;
	}

	.building-description {
		font-size: 1.0625rem;
		line-height: 1.75;
		color: var(--color-text-muted);
		max-width: 65ch;
		margin-bottom: 2.5rem;
	}

	.back-btn {
		font-size: 0.8125rem;
	}

	/* Data table */
	.building-data {
		padding-top: 1rem;
	}
	@media (min-width: 768px) {
		.building-data {
			position: sticky;
			top: 6rem;
			border-left: 1px solid var(--color-border-subtle);
			padding-left: 2.5rem;
		}
	}

	.building-data-title {
		margin-bottom: 1.25rem;
	}

	.spec-list {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.spec-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding: 0.75rem 0;
		border-bottom: 1px solid var(--color-border-subtle);
		font-size: 0.8125rem;
	}
	.spec-key {
		color: var(--color-text-subtle);
		flex-shrink: 0;
	}
	.spec-val {
		color: var(--color-text);
		text-align: right;
	}

	.badge-demolished {
		background: oklch(18% 0.05 30);
		border-color: oklch(30% 0.06 30);
		color: oklch(60% 0.04 30);
	}

	/* 404 state */
	.page-not-found {
		min-height: 60vh;
		display: flex;
		align-items: center;
		padding-top: 5rem;
	}
</style>
