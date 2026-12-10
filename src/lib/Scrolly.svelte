<script lang="ts">
	// Inspired by:
	// - https://www.linkedin.com/pulse/so-you-want-code-data-story-kontinentalist/
	// - https://www.newline.co/courses/better-data-visualizations-with-svelte
	// - https://github.com/jsonkao/svelte-scrollama

	import type { Snippet } from 'svelte';
	import { dev } from '$app/environment';

	let {
		flourishID = 3279466,
		steps = ['First step', 'Second step', 'Third step'],
		title = 'Visualisation Flourish',
		interactive = false
	}: {
		flourishID?: number;
		steps?: (string | Snippet)[];
		title?: string;
		interactive?: boolean;
	} = $props();

	let activeStepIndex = $state(0);
	let scrollyRef: HTMLElement;
	let iframe: HTMLIFrameElement;
	let loadedStory: number | undefined;

	$effect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeStepIndex = Number((entry.target as HTMLElement).dataset.step);
					}
				}
			},
			{ rootMargin: '-50% 0px -50% 0px', threshold: 0 }
		);

		scrollyRef.querySelectorAll('.step').forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	});

	$effect(() => {
		const target = `https://flo.uri.sh/story/${flourishID}/embed#slide-${activeStepIndex}`;

		if (loadedStory !== flourishID) {
			iframe.src = target;
			loadedStory = flourishID;
			return;
		}

		try {
			iframe.contentWindow!.location.replace(target);
		} catch {
			iframe.src = target;
		}
	});

	$effect(() => {
		if (!dev) return;
		const expected = steps.length;

		fetch(`/flourish-proxy/story/${flourishID}/embed`)
			.then((response) => (response.ok ? response.text() : Promise.reject()))
			.then((html) => {
				const slides = html.split('new Flourish.Slide(').length - 1;
				if (slides > 0 && slides !== expected) {
					console.warn(
						`[Scrolly] La story Flourish ${flourishID} a ${slides} diapositives, mais ${expected} étapes ont été fournies.`
					);
				}
			})
			.catch(() => {});
	});
</script>

<svelte:head>
	<link rel="preconnect" href="https://flo.uri.sh" />
	<link rel="preconnect" href="https://public.flourish.studio" />
</svelte:head>

<section bind:this={scrollyRef} class="section-container">
	<div class="foreground">
		{#each steps as step, index}
			<div class="step" data-step={index}>
				<div class="step-content">
					{#if typeof step === 'string'}
						<p>{@html step}</p>
					{:else}
						{@render step()}
					{/if}
				</div>
			</div>
		{/each}
	</div>

	<div class="sticky-background">
		<iframe
			bind:this={iframe}
			{title}
			class="flourish-embed"
			class:interactive
			loading="lazy"
			frameborder="0"
			scrolling="no"
		></iframe>
	</div>
</section>

<style>
	* {
		box-sizing: border-box;
	}

	.section-container {
		margin-top: 1em;
		display: flex;
		flex-direction: row;
	}

	.sticky-background {
		position: sticky;
		top: 0;
		height: 100vh;
		height: 100svh;
		flex: 0 1 60%;
		overflow: hidden;
		z-index: 1;
	}

	.flourish-embed {
		display: block;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}

	.foreground {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex: 0 1 40%;
		pointer-events: none;
	}

	.step {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 20px;
		position: relative;
		z-index: 2;
		width: 100%;
		margin-bottom: 100vh;
	}

	.step:first-child {
		margin-top: 40vh;
	}

	.step:last-child {
		margin-bottom: 0;
		padding-bottom: 100vh;
	}

	.step-content {
		background-color: rgba(245, 245, 245, 0.8);
		box-shadow: 1px 1px 10px rgba(0, 0, 0, 0.2);
		color: black;
		border-radius: 10px;
		padding: 0.5rem 1rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
		z-index: 10;
		font-size: 1rem;
		text-align: left;
		width: 100%;
		max-width: 500px;
		margin: auto;
		pointer-events: auto;
	}

	@media screen and (min-width: 769px) {
		.flourish-embed.interactive {
			pointer-events: auto;
		}
	}

	@media screen and (max-width: 768px) {
		.section-container {
			flex-direction: column-reverse;
		}
		.sticky-background,
		.foreground {
			flex: none;
			width: 100%;
		}
		.foreground {
			margin-top: -80vh;
			margin-top: -80svh;
		}
	}
</style>
