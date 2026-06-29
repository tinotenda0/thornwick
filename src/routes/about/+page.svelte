<script lang="ts">
</script>

<svelte:head>
	<title>About — Thornwick Architecture Review</title>
	<meta
		name="description"
		content="Thornwick is an architecture review focused on the contested, the controversial, and the concrete. Published from London since 2019."
	/>
	<meta property="og:title" content="About Thornwick Architecture Review" />
	<meta
		property="og:description"
		content="Architecture criticism for those who stay when others look away."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://thornwick.review/about" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="page-about">
	<!-- Hero: large typography over near-nothing -->
	<section class="about-hero">
		<div class="container">
			<p class="eyebrow">About</p>
			<h1 class="display about-title">
				Architecture for<br />
				the unconvinced.
			</h1>
		</div>
	</section>

	<hr class="divider" />

	<!-- Manifesto: narrow column, editorial weight -->
	<section class="about-manifesto">
		<div class="container">
			<div class="manifesto-grid">
				<div class="manifesto-body">
					<p class="manifesto-lead">
						Thornwick publishes criticism on buildings that provoke. Not because provocation is
						interesting in itself, but because the buildings that make people uncomfortable tend
						to be the ones that were trying to do something that the comfortable approach
						could not.
					</p>

					<p>
						We are interested in brutalism, in post-war social housing, in civic architecture
						built at a scale that the private market would never attempt, in the decisions
						made by architects and planners who believed that the built environment could
						change how people lived. We are interested in whether they were right.
					</p>

					<p>
						We are not interested in nostalgia. The buildings we cover are not covered because
						they are old or because they resist demolition. They are covered because they
						contain arguments — about density, about material, about who cities are for —
						that have not been resolved by the passage of time.
					</p>

					<p>
						We publish essays, histories, and building records. We do not publish rankings,
						listicles, or photographic tributes. We believe that architecture is an argument
						made in concrete, and that it deserves to be argued about.
					</p>

					<hr class="divider" style="margin-block: 2.5rem" />

					<p>
						Thornwick was founded in London in 2019. We publish four to six pieces per month.
						Submissions are open to writers with a demonstrated interest in the subject.
					</p>
				</div>

				<aside class="manifesto-sidebar" aria-label="Key facts">
					<div class="sidebar-block">
						<p class="sidebar-label eyebrow">Founded</p>
						<p class="sidebar-value mono">2019</p>
					</div>
					<div class="sidebar-block">
						<p class="sidebar-label eyebrow">Based</p>
						<p class="sidebar-value">London, UK</p>
					</div>
					<div class="sidebar-block">
						<p class="sidebar-label eyebrow">Focus</p>
						<p class="sidebar-value">Brutalism, post-war civic architecture, contested heritage</p>
					</div>
					<div class="sidebar-block">
						<p class="sidebar-label eyebrow">Contact</p>
						<p class="sidebar-value">
							<a href="mailto:edit@thornwick.review" class="sidebar-link">edit@thornwick.review</a>
						</p>
					</div>
					<div class="sidebar-block">
						<p class="sidebar-label eyebrow">Submissions</p>
						<p class="sidebar-value" style="font-size:0.875rem; line-height:1.6; color:var(--color-text-muted)">
							Open. Pitch to the editorial address above. We respond within three weeks.
						</p>
					</div>
				</aside>
			</div>
		</div>
	</section>

	<!-- Team section: typography-only row -->
	<section class="about-team">
		<div class="container">
			<h2 class="heading about-team-title">Editorial</h2>
			<div class="team-list" role="list">
				{#each [
					{ name: 'Vera Okonkwo', role: 'Senior Editor', note: 'Specialises in post-war British housing and the politics of demolition.' },
					{ name: 'James Fairweather', role: 'Contributing Writer', note: 'Architectural historian. Former researcher at Sheffield Hallam.' },
					{ name: 'Priya Shetty', role: 'Architecture Critic', note: 'Based in New York. Covers North American civic architecture.' }
				] as member}
					<div class="team-member" role="listitem">
						<div class="team-avatar" aria-hidden="true">{member.name[0]}</div>
						<div>
							<p class="team-name">{member.name}</p>
							<p class="eyebrow" style="margin-bottom:0.25rem">{member.role}</p>
							<p class="team-note text-muted">{member.note}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>
</div>

<style>
	.page-about {
		padding-top: 5rem;
	}

	/* Hero */
	.about-hero {
		padding-block: clamp(4rem, 10vw, 8rem);
	}
	.about-title {
		font-size: clamp(3rem, 8vw, 6.5rem);
		margin-top: 0.75rem;
		line-height: 0.95;
	}

	/* Manifesto */
	.about-manifesto {
		padding-block: clamp(3rem, 6vw, 5rem);
	}

	.manifesto-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
	}
	@media (min-width: 768px) {
		.manifesto-grid {
			grid-template-columns: 3fr 1fr;
			gap: 5rem;
			align-items: start;
		}
	}

	.manifesto-lead {
		font-size: 1.1875rem;
		line-height: 1.75;
		color: var(--color-text);
		font-weight: 400;
		margin-bottom: 1.5rem;
	}

	.manifesto-body p {
		font-size: 1.0625rem;
		line-height: 1.75;
		color: var(--color-text-muted);
		margin-bottom: 1.25rem;
	}
	.manifesto-body p:last-child { margin-bottom: 0; }

	/* Sidebar */
	.manifesto-sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.75rem;
	}
	@media (min-width: 768px) {
		.manifesto-sidebar {
			position: sticky;
			top: 6rem;
			border-left: 1px solid var(--color-border-subtle);
			padding-left: 2rem;
		}
	}

	.sidebar-block {}
	.sidebar-label {
		margin-bottom: 0.375rem;
	}
	.sidebar-value {
		font-size: 0.9375rem;
		color: var(--color-text);
	}
	.sidebar-link {
		color: var(--color-accent);
		text-decoration: none;
		transition: opacity 150ms ease;
	}
	.sidebar-link:hover { opacity: 0.75; }

	/* Team */
	.about-team {
		padding-block: clamp(3rem, 6vw, 5rem);
		border-top: 1px solid var(--color-border-subtle);
		background: var(--color-surface-subtle);
	}

	.about-team-title {
		font-size: clamp(1.75rem, 3vw, 2.5rem);
		margin-bottom: 2.5rem;
	}

	.team-list {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.team-member {
		display: flex;
		align-items: flex-start;
		gap: 1.25rem;
		padding: 1.75rem 0;
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.team-avatar {
		width: 48px;
		height: 48px;
		border-radius: 9999px;
		background: var(--color-accent-dim);
		border: 1px solid var(--color-accent);
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1.125rem;
		color: var(--color-accent);
		flex-shrink: 0;
	}

	.team-name {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 1.125rem;
		letter-spacing: -0.02em;
		color: var(--color-text);
		margin-bottom: 0.25rem;
	}

	.team-note {
		font-size: 0.875rem;
		line-height: 1.6;
		margin-top: 0.25rem;
	}
</style>
