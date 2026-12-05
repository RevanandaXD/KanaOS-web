<script lang="ts">
	import dark from '#lib/assets/dark-dashboard.webp';
	import wallpaper from '#lib/assets/navbar-wallpaper.webp';
	import Icon from '../ui/Icon.svelte';
	import Gauge from '../ui/Gauge.svelte';
	import { demoContainers, heroMeta } from '#lib/data/site.ts';

	const featured = demoContainers.slice(0, 3);
</script>

<section class="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40">
	<!-- Ambient background -->
	<div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
		<div
			class="absolute inset-0"
			style="background:
				radial-gradient(90% 60% at 50% -10%, rgba(142,148,245,0.22), transparent 60%),
				radial-gradient(60% 50% at 85% 8%, rgba(255,158,199,0.10), transparent 70%),
				radial-gradient(50% 40% at 10% 20%, rgba(168,174,255,0.10), transparent 70%);"
		></div>

		<div
			class="absolute inset-x-0 top-[42%] h-[520px] opacity-[0.12] blur-3xl"
			style={`background-image: url(${wallpaper}); background-size: cover; background-position: center; -webkit-mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, #000, transparent 75%); mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, #000, transparent 75%);`}
		></div>

		<div
			class="animate-aurora absolute -top-44 left-1/2 h-130 w-205 -translate-x-1/2 rounded-full bg-lav-500/20 blur-[140px]"
		></div>
		<div class="absolute -left-32 top-24 h-80 w-80 rounded-full bg-rose-glow/10 blur-[120px]"></div>
		<div class="absolute -right-32 top-40 h-80 w-80 rounded-full bg-lav-300/10 blur-[120px]"></div>

		<div class="grid-fade absolute inset-x-0 top-0 h-190"></div>
	</div>

	<div class="mx-auto max-w-4xl px-4 text-center">
		<h1
			class="animate-rise font-display mt-7 text-5xl font-semibold leading-[1.02] tracking-tight text-balance text-mist-100 sm:text-6xl lg:text-7xl"
			style="animation-delay: 80ms"
		>
			Your homelab,<br class="hidden sm:block" />
			<span class="text-gradient"> finally quiet.</span>
		</h1>

		<p
			class="animate-rise mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-pretty text-mist-400 sm:text-base"
			style="animation-delay: 160ms"
		>
			kanaOS is a lightweight dashboard for your system and Docker containers — real-time insight,
			thoughtful widgets, and a single container to run it all.
		</p>

		<div
			class="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
			style="animation-delay: 240ms"
		>
			<a
				href="#quickstart"
				class="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-lav-200 via-lav-300 to-lav-200 px-6 py-3 text-sm font-semibold text-ink-950 shadow-[0_18px_45px_-14px_rgba(168,174,255,0.8)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-16px_rgba(168,174,255,0.95)] sm:w-auto"
			>
				Deploy in one command
				<Icon
					name="arrow-right"
					size={16}
					class="transition-transform group-hover:translate-x-0.5"
				/>
			</a>
			<a
				href="#showcase"
				class="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/3 px-6 py-3 text-sm font-medium text-mist-200 backdrop-blur transition hover:border-white/20 hover:bg-white/6 sm:w-auto"
			>
				<Icon name="dashboard" size={16} class="text-lav-300" />
				Explore the dashboard
			</a>
		</div>

		<ul
			class="animate-rise mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-xs text-mist-500"
			style="animation-delay: 320ms"
		>
			{#each heroMeta as item (item)}
				<li class="inline-flex items-center gap-1.5">
					<Icon name="check" size={13} class="text-lav-400" />
					{item}
				</li>
			{/each}
		</ul>
	</div>

	<!-- Dashboard preview -->
	<div class="relative mx-auto mt-16 max-w-5xl px-4 sm:mt-20">
		<div class="animate-rise relative" style="animation-delay: 360ms">
			<div
				class="absolute -inset-x-6 -top-8 bottom-0 -z-10 rounded-[3rem] bg-linear-to-b from-lav-500/25 via-lav-500/6 to-transparent blur-2xl"
			></div>

			<div
				class="relative rounded-lg border border-white/10 bg-ink-850/80 p-1.5 shadow-[0_50px_140px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-2"
			>
				<div class="flex items-center gap-3 px-2.5 py-2 sm:px-3">
					<div
						class="mx-auto hidden items-center gap-1.5 px-3 py-1 font-mono text-[10px] text-mist-500 sm:flex"
					>
						192.168.0.0
					</div>
					<div
						class="ml-auto flex items-center gap-1.5 rounded-full border border-success/20 bg-success/10 px-2 py-0.5 font-mono text-[9px] text-success sm:ml-0"
					>
						<span class="h-1 w-1 rounded-full bg-success"></span>
						live
					</div>
				</div>

				<div class="overflow-hidden rounded-[18px] border border-white/6 bg-ink-900">
					<img
						src={dark}
						alt="The kanaOS dashboard showing Docker container cards, resource gauges, and widgets"
						class="block w-full"
						width="1919"
						height="922"
					/>
				</div>
			</div>

			<!-- Floating resource card -->
			<div
				class="animate-float absolute -left-8 top-24 hidden w-[218px] rounded-2xl border border-white/10 bg-ink-850/90 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl lg:block"
			>
				<div class="flex items-center justify-between">
					<p class="font-mono text-[10px] tracking-[0.18em] text-mist-500 uppercase">Resources</p>
					<Icon name="activity" size={14} class="text-lav-300" />
				</div>
				<div class="mt-3 space-y-3">
					<Gauge value={34} label="CPU" sub="8 cores" tone="lav" size={50} />
					<Gauge value={62} label="Memory" sub="9.9 / 16 GB" tone="pink" size={50} />
				</div>
			</div>

			<!-- Floating containers card -->
			<div
				class="animate-float-slow absolute -right-8 bottom-16 hidden w-[228px] rounded-2xl border border-white/10 bg-ink-850/90 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl lg:block"
			>
				<div class="flex items-center justify-between">
					<p class="font-mono text-[10px] tracking-[0.18em] text-mist-500 uppercase">Containers</p>
					<span class="rounded-full bg-success/10 px-1.5 py-0.5 font-mono text-[9px] text-success">
						{featured.length}/{featured.length} up
					</span>
				</div>
				<div class="mt-3 space-y-1.5">
					{#each featured as item (item.name)}
						<div class="flex items-center gap-2 rounded-lg bg-white/[0.03] px-2 py-1.5">
							<span class="h-1.5 w-1.5 rounded-full bg-success shadow-[0_0_8px_rgba(127,224,176,0.9)]"></span>
							<span class="truncate text-[11px] text-mist-200">{item.name}</span>
							<span class="ml-auto font-mono text-[9px] text-mist-500">:{item.port}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
