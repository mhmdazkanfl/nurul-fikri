<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button } from '#lib/components/ui/button/index.js';

	const programs = [
		{
			title: 'SD',
			level: 'KELAS 4–6',
			background: 'bg-nf-surface-hero-context',
			description: 'Dasar literasi, numerasi, dan kebiasaan belajar.',
			mobileDescription: 'Perkuat literasi dan numerasi.',
			links: [{ path: 'sd-4-5-6', label: 'Lihat program' }]
		},
		{
			title: 'SMP',
			level: 'KELAS 7–9',
			background: 'bg-nf-surface-brand-subtle',
			description: 'Penguatan materi sekolah dan persiapan ke SMA.',
			mobileDescription: 'Siapkan pelajaran dan masuk SMA.',
			links: [{ path: 'smp-7-8-9', label: 'Lihat program' }]
		},
		{
			title: 'SMA',
			level: 'KELAS 10–12',
			background: 'bg-nf-leaf-100',
			description: 'Materi sekolah dan persiapan seleksi PTN.',
			mobileDescription: 'Siapkan sekolah dan seleksi PTN.',
			links: [
				{ path: 'sma-10-11', label: 'Kelas 10–11' },
				{ path: 'sma-12', label: 'Kelas 12' }
			]
		},
		{
			title: 'Gap Year',
			level: 'LULUSAN SMA',
			background: 'bg-nf-gold-100',
			description: 'Persiapan seleksi PTN bersama program RONIN.',
			mobileDescription: 'Fokus pada persiapan seleksi PTN.',
			links: [{ path: 'gap-year', label: 'Lihat program' }]
		}
	];

	const facts = [
		{ value: '1985', label: 'Tahun berdiri' },
		{ value: '165+', label: 'Cabang di Indonesia' },
		{ value: 'Tatap muka dan daring', label: 'Cara belajar di NF', desktopOnly: true }
	];
</script>

<svelte:head>
	<title>Beranda | Bimbel Nurul Fikri</title>
	<meta
		name="description"
		content="Temukan program belajar Bimbel Nurul Fikri dari SD hingga gap year, sesuai tujuanmu."
	/>
</svelte:head>

<main>
	<section class="relative isolate bg-nf-surface-hero text-nf-sky-100">
		<div
			class="pointer-events-none absolute inset-0 -z-10 after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgb(10_20_40/44%),rgb(10_20_40/35%)_48%,rgb(10_20_40/12%)_80%,rgb(10_20_40/8%))] md:after:bg-[linear-gradient(90deg,rgb(10_20_40/48%),rgb(10_20_40/36%)_42%,rgb(10_20_40/8%)_73%,transparent)]"
			aria-hidden="true"
		>
			<enhanced:img
				class="absolute inset-0 size-full object-cover"
				src="#lib/assets/figma/classroom-background.png?w=1280;1440;1536;1907"
				sizes="(min-width: 48rem) max(79.5625rem, 100vw), 90rem"
				alt=""
				fetchpriority="high"
			/>
		</div>
		<div
			class="page-width grid grid-cols-1 items-center gap-nf-gap-group pt-nf-padding-section-mobile md:min-h-143 md:grid-cols-[minmax(0,674fr)_minmax(0,566fr)] md:pt-0"
		>
			<div
				class="grid content-center justify-items-start gap-nf-gap-default md:gap-nf-gap-group md:py-nf-padding-section-desktop"
			>
				<p class="text-nf-label-small">BIMBINGAN BELAJAR SEJAK 1985</p>
				<h1 class="page-title text-nf-text-on-hero">
					<span class="hidden md:inline">Belajar sampai bisa.<br />Siap melangkah.</span>
					<span class="md:hidden">Belajar sampai<br />bisa.</span>
				</h1>
				<p class="max-w-142 lead">
					Temukan program belajar dari SD hingga gap year, sesuai tujuanmu.
				</p>
				<div
					class="grid w-full grid-cols-1 items-start gap-3 min-[18rem]:grid-cols-2 md:flex md:w-auto md:flex-wrap md:gap-nf-gap-default"
				>
					<Button variant="highlight" class="max-md:px-2" href="#program">
						Jelajahi program <span aria-hidden="true">↓</span>
					</Button>
					<Button variant="outline-on-hero" class="max-md:px-2" href={resolve('/hubungi-kami')}>
						Tanya admin
					</Button>
				</div>
			</div>
			<div
				class="ms-0.5 aspect-264/324 w-full max-w-66 self-end justify-self-center md:ms-[9.54%] md:aspect-432/528 md:w-[76.33%] md:max-w-108 md:justify-self-auto"
			>
				<enhanced:img
					class="size-full object-contain"
					src="#lib/assets/figma/student.png?w=264;432;528;864;1181"
					sizes="(min-width: 48rem) min(27rem, calc(30.6vw - 0.5rem)), min(16.5rem, calc(100vw - 2.5rem))"
					alt="Siswa Bimbel Nurul Fikri membawa buku"
					fetchpriority="high"
				/>
			</div>
		</div>
	</section>

	<div class="bg-nf-surface-hero-context">
		<ul class="page-width grid grid-cols-2 gap-8.25 py-5 text-center md:grid-cols-3 md:py-8">
			{#each facts as fact (fact.value)}
				<li
					class={[
						'relative gap-1 text-nf-label-small md:text-nf-body-small',
						'not-first:before:absolute not-first:before:inset-y-0 not-first:before:-inset-s-4.25 not-first:before:w-px not-first:before:bg-nf-border-subtle md:not-first:before:inset-y-0.5',
						fact.desktopOnly ? 'hidden md:grid' : 'grid'
					]}
				>
					<p class="font-nf-heading text-nf-heading-2 text-nf-text-link">
						{fact.value}
					</p>
					<p>{fact.label}</p>
				</li>
			{/each}
		</ul>
	</div>

	<div class="content-stack">
		<section id="program" aria-labelledby="program-title">
			<div class="mb-nf-gap-group grid gap-nf-gap-tight max-md:text-nf-body-small">
				<h2 class="section-title text-nf-text-primary" id="program-title">
					<span class="hidden md:inline">Pilih program sesuai jenjang</span>
					<span class="md:hidden">Pilih program belajar</span>
				</h2>
				<p>Dari penguatan pelajaran sekolah sampai persiapan seleksi PTN.</p>
			</div>
			<ul
				class="grid grid-cols-1 gap-x-3 gap-y-nf-gap-group min-[18rem]:grid-cols-2 md:gap-x-nf-gap-group min-[65.6875rem]:grid-cols-4"
			>
				{#each programs as program (program.title)}
					<li
						class={[
							'flex min-h-47.5 flex-col rounded-nf-lg p-nf-padding-card-mobile md:min-h-53.75 md:p-nf-padding-card-desktop',
							program.background
						]}
					>
						<p class="text-nf-label-small text-nf-text-link">{program.level}</p>
						<h3 class="mt-nf-gap-tight card-title text-nf-text-primary">{program.title}</h3>
						<p class="mt-nf-gap-tight mb-1.75 max-md:text-nf-body-small">
							<span class="hidden md:inline">{program.description}</span>
							<span class="md:hidden">{program.mobileDescription}</span>
						</p>
						<div class="mt-auto flex flex-wrap gap-x-nf-gap-tight md:gap-x-nf-gap-default">
							{#each program.links as link (link.path)}
								<Button
									variant="link"
									class={program.links.length > 1
										? 'text-nf-label-small md:text-nf-label-default'
										: undefined}
									href={`https://www.bimbelnurulfikri.id/produk/${link.path}`}
									aria-label={`${link.label} ${program.title}`}
								>
									{link.label}
									{#if program.links.length === 1}<span aria-hidden="true">→</span>{/if}
								</Button>
							{/each}
						</div>
					</li>
				{/each}
			</ul>
		</section>

		<section
			class="grid grid-cols-1 items-center gap-nf-gap-default rounded-nf-xl bg-nf-surface-hero-context p-nf-padding-panel-mobile md:grid-cols-[minmax(0,432fr)_minmax(0,736fr)] md:gap-nf-space-32 md:p-nf-padding-panel-desktop"
		>
			<enhanced:img
				class="h-40 w-full rounded-nf-lg object-cover md:h-56.5"
				src="#lib/assets/figma/study.jpg?w=285;320;435;631"
				sizes="(min-width: 48rem) 27rem, max(17.8125rem, calc(100vw - 5rem))"
				alt="Siswa sedang mengerjakan soal"
				loading="lazy"
			/>
			<div class="copy-stack">
				<p class="hidden text-nf-label-small text-nf-text-link md:block">KONSULTASI PROGRAM</p>
				<h2 class="card-title text-nf-text-primary">Butuh bantuan memilih?</h2>
				<p class="hidden md:block">
					Ceritakan tujuan belajarmu kepada tim kami. Kami bantu menemukan program yang sesuai.
				</p>
				<p class="text-nf-body-small md:hidden">Ceritakan tujuan belajarmu kepada tim kami.</p>
				<Button class="max-md:w-full" href={resolve('/hubungi-kami')}>
					Hubungi kami <span aria-hidden="true">→</span>
				</Button>
			</div>
		</section>
	</div>
</main>
