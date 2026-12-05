<script lang="ts">
	import Icon from './Icon.svelte';
	import type { DemoContainer } from '#lib/data/site';

	type Props = {
		container: DemoContainer;
	};

	let { container }: Props = $props();

	const tone = $derived.by(() => {
		if (container.state !== 'running') return 'bg-warning';
		if (container.health === 'unhealthy') return 'bg-danger';
		if (container.health === 'starting') return 'bg-warning';
		return 'bg-success';
	});
</script>

<div
	class="group rounded-2xl border border-white/[0.07] bg-ink-800/70 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.12] hover:bg-ink-750/80"
>
	<div class="flex items-start justify-between gap-2">
		<div
			class="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-lav-400/20 to-lav-200/[0.06] text-lav-300 ring-1 ring-inset ring-white/10"
		>
			<Icon name={container.icon} size={15} />
		</div>
		<span
			class="flex items-center gap-1.5 rounded-full bg-white/[0.04] px-2 py-0.5 text-[10px] text-mist-300 capitalize"
		>
			<span class="h-1.5 w-1.5 rounded-full {tone}"></span>
			{container.state}
		</span>
	</div>

	<h3 class="mt-2.5 truncate text-[13px] font-medium text-mist-100">{container.name}</h3>
	<p class="truncate font-mono text-[10px] text-mist-500" title={container.image}>{container.image}</p>

	<div class="mt-2 flex items-center justify-between border-t border-white/[0.05] pt-2">
		<span class="rounded bg-white/[0.04] px-1.5 py-px font-mono text-[10px] text-mist-400">
			:{container.port}/tcp
		</span>
		<span class="text-[10px] text-mist-500 capitalize">{container.health ?? container.state}</span>
	</div>
</div>
