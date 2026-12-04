<script lang="ts">
	import { resolve } from '$app/paths';
	import SiteNav from './SiteNav.svelte';
</script>

<header class="border-b border-nf-border-subtle">
	<div
		class="page-width flex flex-col justify-between gap-nf-gap-tight py-nf-padding-header-mobile md:flex-row md:items-center md:gap-nf-gap-default md:py-nf-padding-header-desktop"
	>
		<a href={resolve('/')} aria-label="Bimbel Nurul Fikri — Beranda">
			<enhanced:img
				class="h-10.5 w-45.75 max-w-full object-contain md:h-12 md:w-53.5"
				src="#lib/assets/figma/logo.png?w=183;214;366;428"
				sizes="(min-width: 48rem) 13.375rem, min(11.4375rem, calc(100vw - 2.5rem))"
				alt="Bimbel Nurul Fikri"
			/>
		</a>
		<SiteNav placement="header" />
	</div>
</header>
