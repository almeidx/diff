<script lang="ts">
	import { page } from "$app/state";
	import SiteHeader from "#lib/components/SiteHeader.svelte";
	import { PICKER_PATH } from "#lib/url.js";
</script>

<svelte:head>
	<title>{page.status} · diff</title>
</svelte:head>

<div class="flex min-h-full flex-col">
	<SiteHeader />
	<main class="grid flex-1 place-items-center p-6 text-center">
		<div>
			<h1 class="text-5xl font-semibold tracking-tight">{page.status}</h1>
			<p class="mt-3 text-muted">{page.error?.message || "Something went wrong"}</p>
			<a
				href={PICKER_PATH}
				class="mt-6 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
			>
				Compare packages
			</a>
		</div>
	</main>
</div>
