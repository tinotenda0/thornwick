<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const { buildings } = data;

	const statusLabels: Record<string, string> = {
		standing: 'Standing',
		demolished: 'Demolished',
		threatened: 'Threatened'
	};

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
	<title>Buildings — Thornwick Architecture Review</title>
	<meta
		name="description"
		content="A reference archive of significant brutalist and modernist buildings — standing, threatened, and demolished."
	/>
	<meta property="og:title" content="Buildings — Thornwick Architecture Review" />
	<meta
		property="og:description"
		content="A reference archive of significant brutalist and modernist buildings — standing, threatened, and demolished."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://thornwick.review/buildings" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="page-buildings">
	<header class="buildings-page-header">
		<div class="container">
			<p class="eyebrow">Reference</p>
			<h1 class="display buildings-page-title">
				Buildings
			</h1>
			<p class="buildings-desc">
				{buildings.length} structures documented. Standing, demolished, and contested.
			</p>
		</div>
	</header>

	<hr class="divider" />

	<main class="container buildings-main" id="buildings-list">
		<div class="buildings-grid" role="list">
			{#each buildings as building, i}
				<article class="building-card reveal" style="transition-delay:{i * 60}ms" role="listitem">
					<a href="/buildings/{building.slug}" class="building-card-link">
						<div class="building-img-wrap">
							<!--
								INTENTIONAL BUG: raw <img> tag without width and height attributes.
								Orino should flag: missing dimensions cause layout shift (CLS).
							-->
							<img src={building.image} alt={building.imageAlt} class="building-img" />
						</div>
						<div class="building-body">
							<div class="building-status-row">
								<span class="badge {building.status === 'threatened' ? 'badge-accent' : building.status === 'demolished' ? 'badge-demolished' : ''}">
									{statusLabels[building.status]}
								</span>
								<span class="mono text-subtle" style="font-size:0.75rem">{building.year}</span>
							</div>
							<h2 class="building-name">{building.name}</h2>
							<p class="building-architect text-muted">{building.architect}</p>
							<p class="building-location text-subtle">{building.location}</p>
						</div>
					</a>
				</article>
			{/each}
		</div>
	</main>
</div>

<style>
	.page-buildings {
		padding-top: 5rem;
	}

	.buildings-page-header {
		padding-block: clamp(3rem, 6vw, 5rem);
	}

	.buildings-page-title {
		font-size: clamp(3rem, 8vw, 6rem);
		margin-top: 0.75rem;
		margin-bottom: 1rem;
	}

	.buildings-desc {
		font-size: 1rem;
		color: var(--color-text-muted);
		max-width: 42ch;
	}

	.buildings-main {
		padding-block: clamp(3rem, 6vw, 4rem);
	}

	.buildings-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1px;
		border: 1px solid var(--color-border-subtle);
	}
	@media (min-width: 640px) {
		.buildings-grid { grid-template-columns: repeat(2, 1fr); }
	}
	@media (min-width: 1024px) {
		.buildings-grid { grid-template-columns: repeat(3, 1fr); }
	}

	.building-card {
		background: var(--color-surface-subtle);
		border: 1px solid var(--color-border-subtle);
	}

	.building-card-link {
		display: flex;
		flex-direction: column;
		height: 100%;
		text-decoration: none;
		transition: background 150ms ease;
	}
	.building-card-link:hover { background: var(--color-surface); }

	.building-img-wrap {
		aspect-ratio: 4/3;
		overflow: hidden;
	}

	.building-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
		display: block;
	}
	.building-card-link:hover .building-img { transform: scale(1.04); }

	.building-body {
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
	}

	.building-status-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0.25rem;
	}

	.badge-demolished {
		background: oklch(18% 0.05 30);
		border-color: oklch(30% 0.06 30);
		color: oklch(60% 0.04 30);
	}

	.building-name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(1.125rem, 2vw, 1.375rem);
		line-height: 1.15;
		letter-spacing: -0.02em;
		color: var(--color-text);
		transition: color 150ms ease;
	}
	.building-card-link:hover .building-name { color: var(--color-accent); }

	.building-architect {
		font-size: 0.875rem;
		line-height: 1.4;
	}

	.building-location {
		font-size: 0.75rem;
		font-family: var(--font-mono);
		margin-top: 0.25rem;
	}
</style>
