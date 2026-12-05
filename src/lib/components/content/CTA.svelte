<script lang="ts">
	import Icon from '../ui/Icon.svelte';
	import { GITHUB_URL } from '#lib/data/site';
	import { reveal } from '#lib/actions/reveal';
</script>

<section class="relative py-24 sm:py-32">
	<div class="mx-auto max-w-6xl px-4">
		<div
			use:reveal
			class="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-ink-850/60 px-6 py-16 text-center shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)] sm:px-12 sm:py-20"
		>
			<div class="pointer-events-none absolute inset-0 -z-10">
				<div
					class="absolute -top-1/2 left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-lav-500/25 blur-[120px]"
				></div>
				<div
					class="absolute -bottom-1/2 -right-10 h-80 w-80 rounded-full bg-rose-glow/15 blur-[100px]"
				></div>
				<div
					class="absolute inset-0 opacity-[0.35]"
					style="background-image: radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px); background-size: 22px 22px; -webkit-mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 100%); mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 100%);"
				></div>
			</div>

			<span
				class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-lav-300 uppercase"
			>
				<span class="h-1 w-1 rounded-full bg-lav-400"></span>
				Open source · GPL-3.0
			</span>

			<h2
				class="font-display mx-auto mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-balance text-mist-100 sm:text-5xl"
			>
				Give your homelab a <span class="text-gradient">quieter home.</span>
			</h2>

			<p class="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-pretty text-mist-400">
				One container, one port, and a dashboard that finally gets out of the way. Deploy kanaOS in
				the time it takes to read this sentence.
			</p>

			<div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
				<a
					href="#quickstart"
					class="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-lav-200 via-lav-300 to-lav-200 px-6 py-3 text-sm font-semibold text-ink-950 shadow-[0_18px_45px_-14px_rgba(168,174,255,0.8)] transition hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-16px_rgba(168,174,255,0.95)] sm:w-auto"
				>
					Deploy kanaOS
					<Icon
						name="arrow-right"
						size={16}
						class="transition-transform group-hover:translate-x-0.5"
					/>
				</a>
				<a
					href={GITHUB_URL}
					target="_blank"
					rel="noreferrer"
					class="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium text-mist-200 backdrop-blur transition hover:border-white/20 hover:bg-white/[0.06] sm:w-auto"
				>
					<Icon name="github" size={16} />
					Star on GitHub
				</a>
			</div>

			<p class="mt-7 font-mono text-[11px] text-mist-500">
				docker compose up -d · no telemetry · GPL-3.0
			</p>
		</div>
	</div>
</section>
