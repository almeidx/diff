<script lang="ts">
	import Landing from "#lib/components/Landing.svelte";
	import { registries } from "#lib/registries/index.js";
	import { PICKER_PATH } from "#lib/url.js";

	type Sign = "+" | "-" | " ";

	// What the site is for, written as a diff between how upgrades usually go and how they could.
	const files: { name: string; heading?: true; lines: [Sign, string][] }[] = [
		{
			name: "headline.txt",
			heading: true,
			lines: [
				["-", "Trust the changelog."],
				["+", "Read the change."],
			],
		},
		{
			name: "about.md",
			lines: [
				[" ", 'A new version is out. It says "patch".'],
				["-", "Skim the release notes, bump it, and find out on Friday."],
				["+", "See every line that changed, in the files you actually install."],
				["+", "What's published isn't always what's in the repository."],
			],
		},
		{
			name: "how-to-compare.sh",
			lines: [
				["-", "npm pack left-pad@1.2.0 && npm pack left-pad@1.3.0"],
				["-", "tar xf left-pad-1.2.0.tgz && mv package old"],
				["-", "tar xf left-pad-1.3.0.tgz && mv package new"],
				["-", "diff -ru old new | less"],
				["+", "Pick a package. Pick two versions. That's it."],
			],
		},
		{
			name: "privacy.md",
			lines: [
				["+", "Both archives are downloaded and compared by your browser."],
				["+", "There is no server in the middle, so there's nothing to log what you look at."],
			],
		},
		{
			name: "sharing.txt",
			lines: [
				["-", '"it\'s in dist/index.js, around line 400, I think"'],
				["+", "/npm/nanoid/5.0.0...5.0.1"],
			],
		},
	];

	const count = (lines: [Sign, string][], sign: Sign) => lines.filter((line) => line[0] === sign).length;
	const rowClass = { " ": "", "+": "bg-added/12", "-": "bg-deleted/12" };
	const signClass = { " ": "", "+": "text-added", "-": "text-deleted" };
</script>

<svelte:head>
	<title>diff · Compare npm package and WordPress plugin versions</title>
	<meta
		name="description"
		content="See exactly what changed between two releases of an npm package or WordPress plugin."
	/>
	<script src="/picker-link.js"></script>
</svelte:head>

<Landing
	name="Diff"
	title="Compare two versions of an npm package or a WordPress plugin."
	open={{ href: PICKER_PATH, label: "Compare versions" }}
	repo="https://github.com/almeidx/diff"
	license="GPL-3.0"
>
	{#snippet lede()}
		See every line that changed in between. It's free, and there's no account.
	{/snippet}

	<ul class="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-semibold">
		{#each registries as registry (registry.id)}
			<li class="flex items-center gap-2.5">
				<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path d={registry.icon} />
				</svg>
				{registry.label}
				{registry.nameLabel.toLowerCase()}s
			</li>
		{/each}
	</ul>

	<div class="mt-10 space-y-4">
		{#each files as { name, heading, lines } (name)}
			<article class="overflow-hidden rounded-lg border border-border">
				<header class="flex gap-2 border-b border-border bg-surface px-4 py-2 font-mono text-xs">
					<span class="mr-auto">{name}</span>
					<span class="text-added">+{count(lines, "+")}</span>
					<span class="text-deleted">−{count(lines, "-")}</span>
				</header>
				{#each lines as [sign, text] (text)}
					<div
						class={[
							"grid grid-cols-[1.25em_1fr] px-4",
							rowClass[sign],
							heading ? "py-2 text-3xl font-extrabold sm:text-5xl" : "py-0.5 font-mono text-sm",
						]}
					>
						<span class={["select-none", signClass[sign]]} aria-hidden="true">{sign}</span>
						<svelte:element this={heading && sign === "+" ? "h2" : "p"} class="min-w-0 wrap-anywhere">
							{#if sign === "-"}<span class="sr-only">Removed:</span>{/if}
							{#if text.startsWith("/")}<a href={text}>diff.almeidx.dev{text}</a>{:else}{text}{/if}
						</svelte:element>
					</div>
				{/each}
			</article>
		{/each}
	</div>
</Landing>

<style>
	/* The palette in app.css is tuned for backgrounds; as small text on a tint these need more contrast. */
	:global(:root:has(.landing)) {
		--added: #0b6e46;
		--deleted: #b81d28;
	}

	:global(:root[data-theme="dark"]:has(.landing)) {
		--added: #07c480;
		--deleted: #ff6b76;
	}
</style>
