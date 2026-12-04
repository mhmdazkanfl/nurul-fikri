<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { Button } from '#lib/components/ui/button/index.js';

	const milestones = [
		{
			year: '1985',
			title: 'Berawal di Kenari',
			description:
				'Kelas pertama di Jakarta Pusat mendampingi 35 siswa yang bersiap menghadapi seleksi perguruan tinggi.'
		},
		{
			year: '2020',
			title: 'Belajar lebih fleksibel',
			description:
				'Tatap muka dipadukan dengan pembelajaran daring melalui Sistem Informasi Pembelajaran NF.'
		},
		{
			year: 'Kini',
			title: 'Lebih dekat dengan siswa',
			description:
				'Lebih dari 165 cabang mendampingi siswa di berbagai daerah, dari Aceh hingga Malang.'
		}
	];
</script>

<svelte:head>
	<title>Tentang Kami | Bimbel Nurul Fikri</title>
	<meta
		name="description"
		content="Kenali perjalanan Bimbel Nurul Fikri sejak kelas pertamanya pada 1985."
	/>
</svelte:head>

<main>
	<section class="bg-nf-surface-hero-context">
		<div
			class="page-width grid grid-cols-1 items-center gap-nf-gap-group py-nf-padding-section-mobile md:grid-cols-[minmax(0,554fr)_minmax(0,597fr)] md:gap-[clamp(1.5rem,7.847vw,7.0625rem)] md:py-nf-padding-section-desktop"
		>
			<div class="copy-stack">
				<p class="text-nf-label-small text-nf-text-link">TENTANG NURUL FIKRI</p>
				<h1 class="page-title text-nf-text-primary">Berawal dari<br />35 siswa.</h1>
				<p class="lead">
					Pada 1985, mahasiswa Universitas Indonesia merintis bimbingan belajar di Jakarta Pusat.
					Kepedulian itu tumbuh menjadi pendampingan belajar di berbagai daerah.
				</p>
			</div>
			<figure>
				<div class="rounded-nf-xl bg-nf-surface-hero pb-2">
					<enhanced:img
						class="h-50 w-full rounded-nf-xl object-cover md:h-87"
						src="#lib/assets/figma/classroom.png?w=384;480;664;768;930"
						sizes="(min-width: 48rem) 41.5rem, max(23.875rem, calc(100vw - 2.5rem))"
						alt="Pengajar mendampingi siswa di kelas"
					/>
				</div>
				<figcaption class="mt-nf-gap-tight text-nf-caption-default text-nf-text-muted">
					Suasana belajar di Bimbel Nurul Fikri.
				</figcaption>
			</figure>
		</div>
	</section>

	<div class="content-stack">
		<section aria-labelledby="journey-title">
			<h2 class="section-title text-nf-text-primary" id="journey-title">Perjalanan kami</h2>
			<ol
				class="mt-nf-gap-group grid grid-cols-1 gap-nf-gap-group md:grid-cols-3 md:gap-nf-space-32"
			>
				{#each milestones as milestone (milestone.year)}
					<li class="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-3 md:grid-cols-1">
						<div
							class="flex items-center max-md:self-start md:after:h-px md:after:flex-1 md:after:bg-nf-border-subtle"
						>
							<picture>
								<source media="(width < 48rem)" srcset={asset('figma/timeline-bullet.svg')} />
								<img src={asset('figma/timeline-dot.svg')} alt="" />
							</picture>
						</div>
						<div class="grid gap-nf-gap-tight max-md:text-nf-body-small">
							<p
								class="text-nf-label-default text-nf-text-link md:font-nf-heading md:text-nf-heading-2"
							>
								{milestone.year}
							</p>
							<h3 class="font-nf-heading text-nf-heading-4 text-nf-text-primary">
								{milestone.title}
							</h3>
							<p>{milestone.description}</p>
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<section
			class="grid grid-cols-1 items-center gap-nf-space-32 rounded-nf-xl bg-nf-surface-hero p-nf-padding-panel-mobile text-nf-sky-100 md:grid-cols-[minmax(0,733fr)_minmax(0,435fr)] md:p-nf-padding-panel-desktop"
		>
			<div class="copy-stack">
				<p class="text-nf-label-small">CARA BELAJAR DI NF</p>
				<h2 class="font-nf-heading text-nf-heading-3 text-nf-text-on-hero md:text-nf-heading-1">
					Belajar dengan pendampingan
				</h2>
				<p class="text-nf-body-small md:text-nf-body-large">
					Pengajar dari PTN menemani pembelajaran tatap muka dan daring.
				</p>
				<Button variant="highlight" class="max-md:w-full" href={resolve('/#program')}>
					Jelajahi program <span aria-hidden="true">→</span>
				</Button>
			</div>
			<div class="hidden md:block">
				<enhanced:img
					class="h-56.5 w-full rounded-nf-lg object-cover"
					src="#lib/assets/figma/study.jpg?w=285;320;435;631"
					sizes="27.1875rem"
					alt="Siswa sedang mengerjakan soal"
					loading="lazy"
				/>
			</div>
		</section>
	</div>
</main>
