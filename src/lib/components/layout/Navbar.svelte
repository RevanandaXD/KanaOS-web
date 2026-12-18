<script lang="ts">
	import { fly } from 'svelte/transition';
	import Logo from '../ui/Logo.svelte';
	import Icon from '../ui/Icon.svelte';
	import { GITHUB_URL, navLinks, VERSION } from '#lib/data/site.ts';

	let scrolled = $state(false);
	let open = $state(false);

	$effect(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 8;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function close() {
		open = false;
	}
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === 'Escape') open = false;
	}}
/>

<header class="fixed inset-x-0 top-0 z-50">
	<div class="mx-auto max-w-6xl px-4 pt-3 sm:pt-4">
		<div
			class="flex items-center justify-between gap-3 rounded-full border px-4 py-2 transition-all duration-300 sm:px-7 {scrolled
				? 'border-white/10 bg-ink-900/80 shadow-[0_18px_50px_-22px_rgba(0,0,0,0.95)] backdrop-blur-xl'
				: 'border-white/6 bg-ink-900/40 backdrop-blur-md'}"
		>
			<div class="flex items-center gap-5">
				<Logo />

			<nav class="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
				{#each navLinks as link (link.href)}
					<a
						href={link.href}
						class="rounded-full px-3.5 py-2 text-[13px] font-medium text-mist-300 transition-colors hover:bg-white/5 hover:text-mist-100"
					>
						{link.label}
					</a>
				{/each}
			</nav>
			</div>

			<div class="flex items-center gap-1.5">
				<span
					class="hidden px-2.5 py-1 font-mono text-[10px] text-mist-500 lg:inline-flex"
				>
					{VERSION}
				</span>

				<a
					href={GITHUB_URL}
					target="_blank"
					rel="noreferrer"
					aria-label="kanaOS on GitHub"
					class="hidden h-9 w-9 items-center justify-center rounded-full text-mist-300 transition-colors hover:bg-white/6 hover:text-mist-100 sm:inline-flex"
				>
					<Icon name="github" size={17} />
				</a>

				<a
					href="#quickstart"
					class="group hidden items-center gap-1.5 rounded-full bg-linear-to-r from-lav-200 via-lav-300 to-lav-200 px-4 py-2 text-[13px] font-semibold text-ink-950 shadow-[0_10px_30px_-12px_rgba(168,174,255,0.85)] hover:shadow-[0_16px_38px_-14px_rgba(168,174,255,0.95)] sm:inline-flex"
				>
					Get started
				</a>

				<button
					type="button"
					onclick={() => (open = !open)}
					aria-label={open ? 'Close menu' : 'Open menu'}
					aria-expanded={open}
					aria-controls="mobile-menu"
					class="inline-flex h-9 w-9 items-center justify-center rounded-full text-mist-200 transition-colors hover:bg-white/6 lg:hidden"
				>
					<Icon name={open ? 'close' : 'menu'} size={19} />
				</button>
			</div>
		</div>

		{#if open}
			<div
				id="mobile-menu"
				transition:fly={{ y: -8, duration: 180 }}
				class="mt-2 overflow-hidden rounded-3xl border border-white/10 bg-ink-900/90 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl lg:hidden"
			>
				<nav class="flex flex-col" aria-label="Mobile">
					{#each navLinks as link (link.href)}
						<a
							href={link.href}
							onclick={close}
							class="rounded-2xl px-4 py-3 text-sm font-medium text-mist-200 transition-colors hover:bg-white/5 hover:text-mist-100"
						>
							{link.label}
						</a>
					{/each}
				</nav>

				<div class="mt-2 grid grid-cols-2 gap-2 border-t border-white/6 pt-2">
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noreferrer"
						class="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/8 bg-white/3 px-4 py-2.5 text-sm text-mist-200 transition-colors hover:bg-white/6"
					>
						<Icon name="github" size={16} />
						GitHub
					</a>
					<a
						href="#quickstart"
						onclick={close}
						class="inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-lav-200 via-lav-300 to-lav-200 px-4 py-2.5 text-sm font-semibold text-ink-950"
					>
						Get started
					</a>
				</div>
			</div>
		{/if}
	</div>
</header>
