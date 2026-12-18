<script lang="ts">
	let progress = $state(0);

	$effect(() => {
		const update = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			progress = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
		};

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);

		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	});
</script>

<div class="pointer-events-none fixed inset-x-0 top-0 z-[60]" aria-hidden="true">
	<div class="h-[3px] bg-white/[0.04]">
		<div
			class="h-full rounded-r-full bg-gradient-to-r from-lav-200 via-lav-400 to-rose-glow shadow-[0_0_18px_rgba(168,174,255,0.55)] transition-[width] duration-150 ease-out"
			style="width: {progress}%"
		></div>
	</div>
	{#if progress > 3 && progress < 99.5}
		<div class="mt-2 mr-3 flex justify-end sm:mr-4">
			<span
				class="rounded-full border border-white/10 bg-ink-900/80 px-2 py-0.5 font-mono text-[10px] text-mist-300 shadow-lg backdrop-blur"
			>
				{Math.round(progress)}%
			</span>
		</div>
	{/if}
</div>
