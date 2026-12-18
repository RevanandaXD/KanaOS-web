<script lang="ts">
	import Navbar from '#lib/components/layout/Navbar.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import Hero from '#lib/components/content/Hero.svelte';
	import Features from '#lib/components/content/Features.svelte';
	import Showcase from '#lib/components/content/Showcase.svelte';
	import QuickStart from '#lib/components/content/QuickStart.svelte';
	import CTA from '#lib/components/content/CTA.svelte';
	import ScrollProgress from '#lib/components/ui/ScrollProgress.svelte';
</script>

<a
	href="#main"
	class="sr-only rounded-full bg-lav-300 px-4 py-2 text-sm font-medium text-ink-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100"
>
	Skip to content
</a>

<ScrollProgress />
<Navbar />

<main id="main">
	<Hero />
	<Features />
	<Showcase />
	<QuickStart />
	<CTA />
</main>

<Footer />
