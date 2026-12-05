<script lang="ts">
	type Tone = 'lav' | 'pink' | 'green' | 'amber';

	type Props = {
		value?: number;
		label: string;
		sub?: string;
		tone?: Tone;
		size?: number;
	};

	let { value = 0, label, sub = '', tone = 'lav', size = 64 }: Props = $props();

	const radius = 26;
	const circumference = 2 * Math.PI * radius;

	const clamped = $derived(Math.min(100, Math.max(0, value)));
	const offset = $derived(circumference * (1 - clamped / 100));

	const toneClass: Record<Tone, string> = {
		lav: 'text-lav-400',
		pink: 'text-lav-200',
		green: 'text-success',
		amber: 'text-warning'
	};
</script>

<div class="flex items-center gap-3">
	<div class="relative shrink-0" style="width:{size}px;height:{size}px">
		<svg viewBox="0 0 64 64" class="h-full w-full -rotate-90">
			<circle cx="32" cy="32" r={radius} fill="none" stroke="currentColor" class="text-white/[0.07]" stroke-width="5" />
			<circle
				cx="32"
				cy="32"
				r={radius}
				fill="none"
				stroke="currentColor"
				class={toneClass[tone]}
				stroke-width="5"
				stroke-linecap="round"
				stroke-dasharray={circumference}
				stroke-dashoffset={offset}
			/>
		</svg>
		<span class="absolute inset-0 grid place-items-center text-[13px] font-semibold text-mist-100 tabular-nums">
			{Math.round(clamped)}%
		</span>
	</div>
	<div class="min-w-0">
		<p class="truncate text-xs font-medium text-mist-200">{label}</p>
		{#if sub}<p class="truncate font-mono text-[10px] text-mist-500">{sub}</p>{/if}
	</div>
</div>
