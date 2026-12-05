<script lang="ts">
	import Icon from '../ui/Icon.svelte';
	import SectionHeading from '../ui/SectionHeading.svelte';
	import { features } from '#lib/data/site.ts';
	import { reveal } from '#lib/actions/reveal.ts';
	import { spotlight } from '#lib/actions/spotlight.ts';

	const stack = ['SvelteKit', 'Svelte 5', 'TypeScript', 'Tailwind CSS', 'Go', 'Docker'];
</script>

<section id="features" class="relative py-24 sm:py-32">
	<div class="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-white/10 to-transparent"></div>

	<div class="mx-auto max-w-6xl px-4">
		<div use:reveal>
			<SectionHeading
				eyebrow="Features"
				title="Small footprint."
				accent="Full picture."
				body="Everything you need to keep an eye on a home server, and nothing you don't. Each surface is designed to be read in a glance and then forgotten."
			/>
		</div>

		<div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each features as feature, index (feature.title)}
				<article
					use:reveal={{ delay: index * 60 }}
					use:spotlight
					class="spotlight group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-ink-850/60 p-6 transition-colors duration-300 hover:border-white/[0.14] hover:bg-ink-800/60"
				>
					<div class="flex items-start justify-between">
						<div
							class="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-linear-to-br from-lav-400/18 to-lav-200/4 text-lav-300 transition-transform duration-300 group-hover:-rotate-3 "
						>
							<Icon name={feature.icon} size={21} />
						</div>
						<span class="font-mono text-[11px] text-mist-500/70">
							{String(index + 1).padStart(2, '0')}
						</span>
					</div>

					<h3 class="font-display mt-5 text-lg font-medium tracking-tight text-mist-100">
						{feature.title}
					</h3>
					<p class="mt-2 text-[13.5px] leading-relaxed text-mist-400">{feature.body}</p>

					<div
						class="mt-6 h-px w-full bg-linear-to-r from-lav-400/0 via-lav-400/30 to-lav-400/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					></div>
				</article>
			{/each}
		</div>

		<div use:reveal class="mt-16 flex flex-col items-center gap-4">
			<p class="font-mono text-[10px] tracking-[0.24em] text-mist-500 uppercase">Built with</p>
			<div class="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 sm:gap-x-5">
				{#each stack as tech (tech)}
					<span class="font-display text-md text-mist-400/80 border px-2.5 py-0.5 rounded-full">{tech}</span>
				{/each}
			</div>
		</div>
	</div>
</section>
