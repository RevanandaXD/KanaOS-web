<script lang="ts">
	import { cubicOut } from 'svelte/easing';
	import { fade, fly } from 'svelte/transition';
	import dark from '#lib/assets/dark-dashboard.webp';
	import light from '#lib/assets/light-dashboard.webp';
	import monitoring from '#lib/assets/navbar-resource.webp';
	import wallpaper from '#lib/assets/navbar-wallpaper.webp';
	import Icon from '../ui/Icon.svelte';
	import SectionHeading from '../ui/SectionHeading.svelte';
	import { reveal } from '#lib/actions/reveal.ts';

	let theme = $state<'dark' | 'light'>('dark');
	let now = $state<Date | null>(null);

	$effect(() => {
		now = new Date();
		const id = setInterval(() => (now = new Date()), 1000);
		return () => clearInterval(id);
	});

	const screenshot = $derived(theme === 'dark' ? dark : light);
	const time = $derived(
		now
			? now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })
			: '--:--'
	);
	const seconds = $derived(now ? String(now.getSeconds()).padStart(2, '0') : '--');
	const date = $derived(
		now
			? now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
			: 'Today'
	);

	const swatches = ['#a8aeff'];
</script>

<section id="showcase" class="relative py-24 sm:py-32">
	<div class="mx-auto max-w-6xl px-4">
		<div use:reveal>
			<SectionHeading
				eyebrow="Showcase"
				title="Designed to feel"
				accent="quiet."
				body="Light or dark, dense or airy — the interface adapts to your space and then gets out of the way. Flip the theme below and see it settle in."
			/>
		</div>

		<div class="mt-14 grid gap-4 lg:grid-cols-3">
			<!-- Dashboard preview with theme switch -->
			<div
				use:reveal
				class="overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-850/60 lg:col-span-2"
			>
				<div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/6 p-4 sm:p-5">
					<div>
						<p class="font-mono text-[10px] tracking-[0.2em] text-mist-500 uppercase">
							Dashboard
						</p>
						<h3 class="font-display mt-1 text-lg tracking-tight text-mist-100">
							Everything, at a glance
						</h3>
					</div>

					<div
						class="inline-flex rounded-full border border-white/10 bg-white/3 p-1"
						role="group"
						aria-label="Preview theme"
					>
						<button
							type="button"
							onclick={() => (theme = 'dark')}
							aria-pressed={theme === 'dark'}
							class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors {theme ===
							'dark'
								? 'bg-white/10 text-mist-100'
								: 'text-mist-400 hover:text-mist-200'}"
						>
							<Icon name="moon" size={13} />
							Dark
						</button>
						<button
							type="button"
							onclick={() => (theme = 'light')}
							aria-pressed={theme === 'light'}
							class="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors {theme ===
							'light'
								? 'bg-white/10 text-mist-100'
								: 'text-mist-400 hover:text-mist-200'}"
						>
							<Icon name="sun" size={13} />
							Light
						</button>
					</div>
				</div>

				<div class="p-2 sm:p-3">
					<div
						class="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-900 aspect-[1919/922]"
					>
						{#key theme}
							<img
								src={screenshot}
								alt="The kanaOS dashboard preview in {theme} mode"
								class="absolute inset-0 h-full w-full object-cover"
								width="1919"
								height="922"
								in:fly={{ y: 10, duration: 360, delay: 70, easing: cubicOut, opacity: 0 }}
								out:fade={{ duration: 200, easing: cubicOut }}
							/>
						{/key}
					</div>
				</div>
			</div>

			<!-- Live widget -->
			<div
				use:reveal={{ delay: 80 }}
				class="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-ink-800/80 to-ink-850/60 p-6"
			>
				<div class="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-lav-400/10 blur-3xl"></div>

				<div class="flex items-center justify-between">
					<p class="font-mono text-[10px] tracking-[0.2em] text-mist-500 uppercase">Local time</p>
					<Icon name="clock" size={15} class="text-lav-300" />
				</div>

				<div class="mt-5 flex items-baseline gap-1">
					<span class="font-display text-5xl font-light tracking-tight text-mist-100 tabular-nums">
						{time}
					</span>
					<span class="text-lg text-mist-500 tabular-nums">{seconds}</span>
				</div>
				<p class="mt-2 text-sm text-mist-400">{date}</p>

				<div class="mt-5 flex items-center justify-between rounded-2xl bg-white/[0.03] px-3.5 py-2.5 ring-1 ring-inset ring-white/[0.05]">
					<div class="flex items-center gap-2">
						<Icon name="sun" size={16} class="text-warning" />
						<span class="text-xs text-mist-300">Mostly clear</span>
					</div>
					<span class="font-display text-sm text-mist-100">24°</span>
				</div>
			</div>

			<!-- Monitoring -->
			<div
				use:reveal
				class="flex flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-850/60 sm:flex-row lg:col-span-2"
			>
				<div class="flex flex-col justify-between p-6 sm:w-1/2 sm:p-7">
					<div>
						<p class="font-mono text-[10px] tracking-[0.2em] text-mist-500 uppercase">System</p>
						<h3 class="font-display mt-2 text-xl tracking-tight text-mist-100">
							Health you can feel
						</h3>
						<p class="mt-2 text-[13.5px] leading-relaxed text-mist-400">
							CPU, memory, and disk rendered as soft rings instead of noisy graphs. Read it in a
							glance, then close the tab.
						</p>
					</div>

					<div class="mt-6 flex flex-wrap gap-2">
						{#each ['Linux', '6.x kernel', '42d uptime'] as chip (chip)}
							<span class="rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-mist-400">
								{chip}
							</span>
						{/each}
					</div>
				</div>

				<div class="relative min-h-48 sm:w-1/2">
					<img
						src={monitoring}
						alt="kanaOS system monitoring panel with resource usage"
						class="absolute inset-0 h-full w-full object-cover object-left-top opacity-90"
					/>
					<div class="absolute inset-0 bg-gradient-to-t from-ink-850 via-ink-850/30 to-transparent sm:bg-gradient-to-r sm:from-ink-850 sm:via-ink-850/20 sm:to-transparent"></div>
				</div>
			</div>

			<!-- Wallpaper palettes -->
			<div
				use:reveal={{ delay: 80 }}
				class="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-850/60"
			>
				<img
					src={wallpaper}
					alt="kanaOS wallpaper preview"
					class="absolute inset-0 h-full w-full object-cover opacity-25"
				/>
				<div class="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/80 to-ink-900/40"></div>

				<div class="relative flex h-full flex-col justify-between p-6">
					<div>
						<p class="font-mono text-[10px] tracking-[0.2em] text-mist-500 uppercase">Theme</p>
						<h3 class="font-display mt-2 text-xl tracking-tight text-mist-100">
							Wallpaper-driven palettes
						</h3>
					</div>

					<div class="mt-10">
						<div class="flex gap-2">
							{#each swatches as color (color)}
								<span
									class="h-8 w-8 rounded-full ring-1 ring-white/20"
									style="background: {color}"
								></span>
							{/each}
						</div>
						<p class="mt-3 text-xs leading-relaxed text-mist-400">
							Swap wallpapers, keep your preferences. Everything stays local.
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
