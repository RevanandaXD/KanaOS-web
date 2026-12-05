<script lang="ts">
	import Logo from '../ui/Logo.svelte';
	import Icon from '../ui/Icon.svelte';
	import { footerGroups, GITHUB_URL, VERSION } from '#lib/data/site.ts';

	const year = new Date().getFullYear();
</script>

<footer class="relative border-t border-white/[0.06] pb-10 pt-16">
	<div class="mx-auto max-w-6xl px-4">
		<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)] lg:gap-8">
			<div class="sm:col-span-2 lg:col-span-1">
				<Logo />
				<p class="mt-4 max-w-xs text-sm leading-relaxed text-mist-400">
					A calm, lightweight dashboard for self-hosted environments. Built for people who like
					their homelab quiet.
				</p>

				<div class="mt-5 flex items-center gap-2">
					<a
						href={GITHUB_URL}
						target="_blank"
						rel="noreferrer"
						aria-label="kanaOS on GitHub"
						class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-mist-300 transition-colors hover:border-white/20 hover:text-mist-100"
					>
						<Icon name="github" size={16} />
					</a>
				</div>
			</div>

			{#each footerGroups as group (group.title)}
				<div>
					<p class="font-mono text-[10px] tracking-[0.2em] text-mist-500 uppercase">{group.title}</p>
					<ul class="mt-4 space-y-2.5">
						{#each group.links as link (link.label)}
							<li>
								<a
									href={link.href}
									target={link.href.startsWith('#') ? undefined : '_blank'}
									rel={link.href.startsWith('#') ? undefined : 'noreferrer'}
									class="text-sm text-mist-400 transition-colors hover:text-mist-100"
								>
									{link.label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div
			class="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-mist-500 sm:flex-row sm:items-center"
		>
			<p>
				© {year} kanaOS · Crafted by
				<a
					href="https://github.com/RevanandaXD"
					target="_blank"
					rel="noreferrer"
					class="text-mist-400 transition-colors hover:text-mist-200">Revananda</a
				>
			</p>

			<div class="flex flex-wrap items-center gap-x-4 gap-y-2">
				<span class="font-mono">{VERSION}</span>
				<span class="hidden h-3 w-px bg-white/10 sm:block"></span>
				<span>Built with SvelteKit + Go</span>
				<span class="hidden h-3 w-px bg-white/10 sm:block"></span>
				<a
					href="{GITHUB_URL}/blob/main/LICENSE"
					target="_blank"
					rel="noreferrer"
					class="transition-colors hover:text-mist-200">GPL-3.0</a
				>
			</div>
		</div>
	</div>
</footer>
