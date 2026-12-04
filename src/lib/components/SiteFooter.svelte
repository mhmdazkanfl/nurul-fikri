<script lang="ts">
	import SiteNav from './SiteNav.svelte';
</script>

<footer
	class="relative isolate bg-nf-surface-hero text-nf-sky-100 before:absolute before:inset-0 before:-z-10 before:bg-nf-footer-pattern before:bg-size-[136px_104px] before:opacity-20 before:mix-blend-screen"
>
	<div
		class="page-width grid gap-nf-gap-group py-nf-padding-panel-mobile md:py-nf-padding-panel-desktop"
	>
		<div class="flex flex-col gap-nf-gap-default md:flex-row md:items-center md:justify-between">
			<div class="grid gap-nf-gap-tight text-nf-body-small">
				<p class="font-nf-heading text-nf-heading-4 text-nf-text-on-hero">Bimbel Nurul Fikri</p>
				<p>Bimbingan dan Konsultasi Belajar</p>
			</div>
			<SiteNav placement="footer" />
		</div>
		<hr class="border-nf-navy-500" />
		<small class="text-nf-caption-default">© BKB Nurul Fikri</small>
	</div>
</footer>
