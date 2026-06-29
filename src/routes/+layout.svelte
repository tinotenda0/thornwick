<script lang="ts">
	import '../app.css';

	let { children } = $props();

	let mobileOpen = $state(false);
	let scrolled = $state(false);

	const navLinks = [
		{ label: 'Articles', href: '/articles' },
		{ label: 'Buildings', href: '/buildings' },
		{ label: 'About', href: '/about' }
	];

	function handleScroll() {
		scrolled = window.scrollY > 40;
	}
</script>

<svelte:window on:scroll={handleScroll} />

<!-- Floating pill nav (Pattern N1) -->
<div class="nav-wrapper">
	<nav
		class="pill-nav"
		class:scrolled
		aria-label="Main navigation"
	>
		<a href="/" class="nav-logo" aria-label="Thornwick home">
			<span class="logo-mark">T</span>
			<span class="logo-word">THORNWICK</span>
		</a>

		<div class="nav-links" aria-hidden={mobileOpen}>
			{#each navLinks as link}
				<a href={link.href} class="nav-link">{link.label}</a>
			{/each}
		</div>

		<a href="/articles" class="btn btn-primary nav-cta">Read now</a>

		<button
			class="hamburger"
			aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
			aria-expanded={mobileOpen}
			onclick={() => (mobileOpen = !mobileOpen)}
		>
			{#if mobileOpen}
				<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
					<line x1="2" y1="2" x2="16" y2="16" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
					<line x1="16" y1="2" x2="2" y2="16" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
				</svg>
			{:else}
				<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
					<line x1="2" y1="5" x2="16" y2="5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
					<line x1="2" y1="9" x2="16" y2="9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
					<line x1="2" y1="13" x2="16" y2="13" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
				</svg>
			{/if}
		</button>
	</nav>
</div>

<!-- Mobile full-screen menu -->
<div
	class="mobile-menu"
	class:open={mobileOpen}
	aria-hidden={!mobileOpen}
	role="dialog"
	aria-label="Navigation menu"
>
	<div class="mobile-menu-head">
		<a href="/" class="nav-logo" onclick={() => (mobileOpen = false)}>
			<span class="logo-mark">T</span>
			<span class="logo-word">THORNWICK</span>
		</a>
		<button
			aria-label="Close menu"
			onclick={() => (mobileOpen = false)}
			class="hamburger"
		>
			<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
				<line x1="2" y1="2" x2="16" y2="16" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
				<line x1="16" y1="2" x2="2" y2="16" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
			</svg>
		</button>
	</div>
	<nav class="mobile-nav" aria-label="Mobile navigation">
		{#each navLinks as link, i}
			<a
				href={link.href}
				class="mobile-link"
				style="transition-delay: {mobileOpen ? i * 50 : 0}ms"
				onclick={() => (mobileOpen = false)}
			>{link.label}</a>
		{/each}
	</nav>
	<div class="mobile-cta">
		<a href="/articles" class="btn btn-accent" onclick={() => (mobileOpen = false)}>Read now</a>
	</div>
</div>

<main id="main" tabindex="-1">
	{@render children()}
</main>

<footer class="site-footer">
	<div class="container footer-inner">
		<div class="footer-brand">
			<a href="/" class="nav-logo">
				<span class="logo-mark">T</span>
				<span class="logo-word">THORNWICK</span>
			</a>
			<p class="footer-desc">
				Architecture criticism for those who stay when others look away.
				Published from London since 2019.
			</p>
		</div>
		<div class="footer-links">
			<a href="/articles" class="footer-link">Articles</a>
			<a href="/buildings" class="footer-link">Buildings</a>
			<a href="/about" class="footer-link">About</a>
			<span class="footer-sep" aria-hidden="true">·</span>
			<span class="footer-copy">© 2025 Thornwick</span>
		</div>
	</div>
</footer>

<style>
	/* Nav wrapper */
	.nav-wrapper {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 30;
		display: flex;
		justify-content: center;
		padding: 1rem 1rem 0;
		pointer-events: none;
	}

	/* Pill nav */
	.pill-nav {
		pointer-events: auto;
		display: flex;
		align-items: center;
		gap: 0.25rem;
		background: oklch(9% 0.01 35 / 0.7);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border: 1px solid oklch(22% 0.02 35);
		border-radius: 9999px;
		padding: 0.375rem 0.5rem 0.375rem 1rem;
		transition: background 250ms ease, box-shadow 250ms ease;
		width: max-content;
		max-width: calc(100vw - 2rem);
	}
	.pill-nav.scrolled {
		background: oklch(9% 0.01 35 / 0.95);
		box-shadow: 0 4px 32px oklch(0% 0 0 / 0.4);
	}

	/* Logo */
	.nav-logo {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		margin-right: 0.75rem;
		flex-shrink: 0;
	}
	.logo-mark {
		width: 28px;
		height: 28px;
		background: var(--color-accent);
		color: oklch(9% 0.01 35);
		border-radius: 4px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--font-display);
		font-weight: 900;
		font-size: 1rem;
		letter-spacing: -0.04em;
		flex-shrink: 0;
	}
	.logo-word {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 0.875rem;
		letter-spacing: 0.06em;
		color: var(--color-text);
	}

	/* Nav links */
	.nav-links {
		display: none;
		align-items: center;
	}
	@media (min-width: 768px) {
		.nav-links { display: flex; }
	}

	.nav-link {
		padding: 0.375rem 0.875rem;
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--color-text-muted);
		border-radius: 9999px;
		transition: color 150ms ease, background 150ms ease;
		text-decoration: none;
	}
	.nav-link:hover {
		color: var(--color-text);
		background: oklch(22% 0.02 35);
	}

	.nav-cta {
		display: none;
		font-size: 0.8125rem;
		padding: 0.5rem 1rem;
		margin-left: 0.25rem;
	}
	@media (min-width: 640px) {
		.nav-cta { display: inline-flex; }
	}

	/* Hamburger */
	.hamburger {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		border: none;
		background: transparent;
		color: var(--color-text-muted);
		cursor: pointer;
		border-radius: 9999px;
		transition: color 150ms ease, background 150ms ease;
		flex-shrink: 0;
	}
	.hamburger:hover {
		color: var(--color-text);
		background: oklch(22% 0.02 35);
	}
	@media (min-width: 768px) {
		.hamburger { display: none; }
	}

	/* Mobile menu */
	.mobile-menu {
		position: fixed;
		inset: 0;
		z-index: 100;
		background: var(--color-bg);
		display: flex;
		flex-direction: column;
		opacity: 0;
		pointer-events: none;
		transform: translateX(100%);
		transition: opacity 250ms ease, transform 250ms cubic-bezier(0.16, 1, 0.3, 1);
	}
	.mobile-menu.open {
		opacity: 1;
		pointer-events: auto;
		transform: translateX(0);
	}
	@media (min-width: 768px) {
		.mobile-menu { display: none; }
	}

	.mobile-menu-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1.25rem 1.5rem;
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.mobile-nav {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 2rem 1.5rem;
		gap: 0;
	}
	.mobile-link {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: clamp(2.5rem, 12vw, 4rem);
		color: var(--color-text);
		line-height: 1.15;
		padding: 0.5rem 0;
		border-bottom: 1px solid var(--color-border-subtle);
		transition: color 150ms ease, opacity 200ms ease, transform 200ms ease;
		text-decoration: none;
		opacity: 0;
		transform: translateY(8px);
	}
	.mobile-menu.open .mobile-link {
		opacity: 1;
		transform: translateY(0);
	}
	.mobile-link:hover { color: var(--color-accent); }

	.mobile-cta {
		padding: 1.5rem;
	}
	.mobile-cta .btn {
		width: 100%;
		justify-content: center;
		font-size: 1rem;
		padding: 1rem;
	}

	/* Main */
	main {
		min-height: 100dvh;
	}

	/* Footer */
	.site-footer {
		border-top: 1px solid var(--color-border-subtle);
		padding-block: 2rem;
		margin-top: 4rem;
	}
	.footer-inner {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}
	@media (min-width: 640px) {
		.footer-inner {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
		}
	}
	.footer-desc {
		font-size: 0.8125rem;
		color: var(--color-text-muted);
		margin-top: 0.5rem;
		max-width: 30ch;
		line-height: 1.5;
	}
	.footer-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.25rem 1rem;
		font-size: 0.8125rem;
		color: var(--color-text-muted);
	}
	.footer-link {
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color 150ms ease;
	}
	.footer-link:hover { color: var(--color-text); }
	.footer-sep { color: var(--color-border); }
	.footer-copy { color: var(--color-text-subtle); }
</style>
