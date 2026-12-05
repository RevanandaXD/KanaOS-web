<script lang="ts">
	type Props = {
		eyebrow: string;
		title: string;
		accent?: string;
		body?: string;
		align?: 'center' | 'left';
	};

	let { eyebrow, title, accent = '', body = '', align = 'center' }: Props = $props();

	const alignment = $derived(
		align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
	);
</script>

<div class="flex max-w-2xl flex-col {alignment}">
	<span
		class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-3 py-1 font-mono text-[11px] tracking-[0.22em] text-lav-300 uppercase"
	>
		{eyebrow}
	</span>
	<h2
		class="font-display mt-5 text-3xl font-semibold tracking-tight text-balance text-mist-100 sm:text-4xl lg:text-[2.7rem] lg:leading-[1.08]"
	>
		{title}{#if accent}<span class="text-gradient"> {accent}</span>{/if}
	</h2>
	{#if body}
		<p class="mt-4 max-w-xl text-[15px] leading-relaxed text-pretty text-mist-400">{body}</p>
	{/if}
</div>
