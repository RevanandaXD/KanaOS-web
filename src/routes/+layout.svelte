<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.ico';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>kanaOS | Your homelab, finally quiet</title>
	<meta
		name="description"
		content="kanaOS is a lightweight, self-hosted dashboard for monitoring your system and Docker containers in real time. One container, one port, a UI that stays out of your way."
	/>
	<meta name="author" content="Revananda" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="kanaOS | Your homelab, finally quiet" />
	<meta
		property="og:description"
		content="A calm, beautiful dashboard for your self-hosted world. Real-time system and Docker monitoring in a single lightweight container."
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="color-scheme" content="dark" />
</svelte:head>

{@render children()}
