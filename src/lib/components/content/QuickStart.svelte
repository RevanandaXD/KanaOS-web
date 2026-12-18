<script lang="ts">
	import Icon from '../ui/Icon.svelte';
	import SectionHeading from '../ui/SectionHeading.svelte';
	import { quickStartSteps } from '#lib/data/site.ts';
	import { reveal } from '#lib/actions/reveal.ts';

	type Token = { text: string; tone?: string };

	const codeLines: Token[][] = [
		[{ text: 'services:', tone: 'text-lav-300' }],
		[{ text: '  kanaos:', tone: 'text-lav-300' }],
		[
			{ text: '    image:', tone: 'text-mist-500' },
			{ text: ' ghcr.io/revanandaxd/kanaos:latest', tone: 'text-mist-200' }
		],
		[{ text: '    ports:', tone: 'text-mist-500' }],
		[{ text: '      - ' }, { text: '"3000:8080"', tone: 'text-lav-200' }],
		[{ text: '    environment:', tone: 'text-mist-500' }],
		[{ text: '      - DOCKER_CACHE_TTL=3s', tone: 'text-mist-300' }],
		[{ text: '    volumes:', tone: 'text-mist-500' }],
		[
			{ text: '      - /var/run/docker.sock:/var/run/docker.sock', tone: 'text-mist-300' },
			{ text: ':ro', tone: 'text-success' }
		],
		[{ text: '    restart: unless-stopped', tone: 'text-mist-300' }]
	];

	const snippet = codeLines.map((line) => line.map((token) => token.text).join('')).join('\n');

	let copied = $state(false);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	async function copySnippet() {
		try {
			await navigator.clipboard.writeText(snippet);
			copied = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}
</script>

<section id="quickstart" class="relative py-24 sm:py-32">
	<div class="mx-auto max-w-6xl px-4">
		<div use:reveal>
			<SectionHeading
				eyebrow="Quick start"
				title="From zero to dashboard in"
				accent="one command."
				body="No database, no external services, no setup wizard. Drop the compose file on a machine with Docker, bring it up, and open the port."
			/>
		</div>

		<div class="mt-14 grid items-start gap-4 lg:grid-cols-2">
			<div>
				<ol class="space-y-3">
					{#each quickStartSteps as step, index (step.title)}
						<li
							use:reveal={{ delay: index * 70 }}
							class="flex gap-4 rounded-3xl border border-white/[0.07] bg-ink-850/50 p-5"
						>
							<span
								class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-lav-400/25 bg-lav-400/10 font-mono text-sm text-lav-300"
							>
								{index + 1}
							</span>
							<div class="min-w-0">
								<h3 class="font-display text-base tracking-tight text-mist-100">{step.title}</h3>
								<p class="mt-1 text-[13px] leading-relaxed text-mist-400">{step.body}</p>
							</div>
						</li>
					{/each}
				</ol>

				<div
					use:reveal={{ delay: 210 }}
					class="mt-3 flex items-start gap-3 rounded-3xl border border-white/[0.07] bg-white/2 p-5"
				>
					<span class="mt-0.5 text-lav-300"><Icon name="shield" size={18} /></span>
					<p class="text-xs leading-relaxed text-mist-400">
						<span class="font-medium text-mist-200">Read-only by design.</span> The Docker socket is
						mounted
						<code class="rounded bg-white/6 px-1 py-0.5 font-mono text-[11px] text-lav-200">:ro</code>,
						and kanaOS never phones home.
					</p>
				</div>
			</div>

			<div use:reveal={{ delay: 100 }} class="relative min-w-0 lg:sticky lg:top-24">
				<div class="absolute -inset-4 -z-10 rounded-[2.5rem] bg-lav-500/10 blur-2xl"></div>

				<div
					class="overflow-hidden rounded-3xl border border-white/10 bg-ink-950/90 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.95)] backdrop-blur-xl"
				>
					<div class="flex items-center gap-3 border-b border-white/6 px-4 py-3">
						<span class="font-mono text-[11px] text-mist-500">compose.yaml</span>

						<button
							type="button"
							onclick={copySnippet}
							class="ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/8 bg-white/3 px-2.5 py-1 text-[11px] text-mist-300 transition-colors hover:border-white/20 hover:bg-white/6 hover:text-mist-100"
						>
							<Icon name={copied ? 'check' : 'copy'} size={12} class={copied ? 'text-success' : ''} />
							{copied ? 'Copied' : 'Copy'}
						</button>
					</div>

					<div class="overflow-x-auto p-4 sm:p-5">
						<div class="font-mono text-[11.5px] leading-[1.75] sm:text-xs">
							{#each codeLines as line, index (index)}
								<div class="flex gap-4">
									<span class="w-4 shrink-0 text-right text-mist-500/40 select-none"
										>{index + 1}</span
									>
									<span class="whitespace-pre">{#each line as token, tokenIndex (tokenIndex)}<span
												class={token.tone ?? 'text-mist-400'}>{token.text}</span
											>{/each}</span
									>
								</div>
							{/each}
						</div>
					</div>

					<div class="border-t border-white/[0.06] bg-white/[0.02] px-4 py-3 font-mono text-[11.5px] sm:text-xs">
						<div>
							<span class="text-lav-300">$</span>
							<span class="text-mist-200"> docker compose up -d</span>
							<span
								class="animate-blink ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-lav-300/80"
							></span>
						</div>
						<p class="mt-1.5 text-mist-500">
							<span class="text-success">✔</span> kanaOS is running at
							<span class="text-lav-200">http://localhost:3000</span>
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
