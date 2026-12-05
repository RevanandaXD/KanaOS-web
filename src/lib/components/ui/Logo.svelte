<script lang="ts">
	import logo from '#lib/assets/favicon.ico'
	type Props = {
		class?: string;
		showWordmark?: boolean;
	};

	let { class: className = '', showWordmark = true }: Props = $props();
</script>

<a href="/" class="group inline-flex items-center gap-2.5 {className}" aria-label="kanaOS home">
	<img src={logo} alt="logo" class="w-6.5 h-6.5"/>
	{#if showWordmark}
		<span class="font-display text-[17px] font-semibold tracking-tight text-mist-100">
			kana<span class="text-lav-300">OS</span>
		</span>
	{/if}
</a>
