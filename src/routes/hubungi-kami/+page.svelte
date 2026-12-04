<script lang="ts">
	import { asset } from '$app/paths';
	import { Button } from '#lib/components/ui/button/index.js';

	const channels = [
		{
			title: 'Telepon',
			value: '(021) 7884 4449',
			href: 'tel:+622178844449',
			action: 'Telepon'
		},
		{
			title: 'Email',
			value: 'official.bimbelnf@gmail.com',
			href: 'mailto:official.bimbelnf@gmail.com',
			action: 'Kirim email',
			mobileAction: 'Email'
		}
	];
</script>

<svelte:head>
	<title>Hubungi Kami | Bimbel Nurul Fikri</title>
	<meta
		name="description"
		content="Tanyakan program, pendaftaran, atau lokasi cabang terdekat kepada tim Bimbel Nurul Fikri."
	/>
</svelte:head>

<main>
	<section class="bg-nf-surface-hero-context">
		<div
			class="page-width grid grid-cols-1 items-center gap-nf-gap-group py-nf-padding-section-mobile md:grid-cols-[minmax(0,640fr)_minmax(0,534fr)] md:gap-[clamp(1.75rem,6.25vw,5.625rem)] md:py-nf-padding-section-desktop"
		>
			<div class="copy-stack">
				<p class="text-nf-label-small text-nf-text-link">BANTUAN DAN INFORMASI</p>
				<h1 class="page-title text-nf-text-primary">Hubungi kami.</h1>
				<p class="lead">
					Tanyakan program, pendaftaran, atau lokasi cabang terdekat. Tim NF siap membantu.
				</p>
			</div>
			<div
				class="relative isolate copy-stack overflow-hidden rounded-nf-xl bg-nf-surface-hero p-nf-padding-panel-mobile text-nf-sky-100 md:p-nf-padding-panel-desktop"
			>
				<img
					class="pointer-events-none absolute -top-11.75 -right-25.25 -z-10 hidden max-w-none md:block"
					src={asset('figma/whatsapp-accent.svg')}
					alt=""
				/>
				<p class="text-nf-label-small">CHAT DENGAN ADMIN NF</p>
				<h2 class="font-nf-heading text-nf-heading-2 text-nf-text-on-hero">WhatsApp</h2>
				<p class="text-nf-body-large">0852 8224 4098</p>
				<Button variant="highlight" class="max-md:w-full" href="https://wa.me/6285282244098">
					Chat WhatsApp <span aria-hidden="true">→</span>
				</Button>
			</div>
		</div>
	</section>

	<div class="content-stack">
		<div
			class="grid grid-cols-1 items-start gap-nf-gap-group md:grid-cols-[minmax(0,584fr)_minmax(0,648fr)] md:gap-nf-space-32"
		>
			<section aria-labelledby="channels-title">
				<h2 class="card-title text-nf-text-primary" id="channels-title">Cara lain menghubungi</h2>
				<ul class="mt-nf-gap-default grid gap-nf-gap-default">
					{#each channels as channel (channel.title)}
						<li
							class="flex items-center justify-between gap-3 rounded-nf-lg border border-nf-border-subtle px-nf-padding-control-inline py-nf-padding-control-block min-[56.3125rem]:px-nf-padding-panel-desktop"
						>
							<div class="grid min-w-0 gap-1 wrap-anywhere max-md:text-nf-body-small">
								<h3
									class="font-nf-heading text-nf-heading-4 text-nf-text-primary md:text-nf-heading-3"
								>
									{channel.title}
								</h3>
								<p>{channel.value}</p>
							</div>
							<Button variant="outline" class="shrink-0" href={channel.href}>
								{#if channel.mobileAction}
									<span class="hidden md:inline">{channel.action}</span>
									<span class="md:hidden">{channel.mobileAction}</span>
								{:else}
									{channel.action}
								{/if}
							</Button>
						</li>
					{/each}
				</ul>
			</section>

			<section
				class="copy-stack rounded-nf-xl bg-nf-surface-hero-context p-nf-padding-panel-mobile md:p-nf-padding-panel-desktop"
			>
				<p class="text-nf-label-small text-nf-text-link">LOKASI DAN JAM LAYANAN</p>
				<h2 class="card-title text-nf-text-primary">Kantor pusat</h2>
				<address class="lead not-italic">
					Jl. Taman Margasatwa Raya No. 6<br />
					Jati Padang, Pasar Minggu<br />
					Jakarta Selatan 12540
				</address>
				<p
					class="w-full border-t border-nf-border-subtle pt-nf-gap-default text-nf-label-default text-nf-text-link"
				>
					Senin–Sabtu · 09.00–17.00 WIB
				</p>
			</section>
		</div>

		<section
			class="grid grid-cols-1 items-center gap-nf-gap-default rounded-nf-xl bg-nf-surface-brand-subtle p-nf-padding-panel-mobile md:grid-cols-[minmax(10rem,25%)_minmax(0,1fr)_auto] md:gap-nf-space-32 md:p-nf-padding-panel-desktop"
		>
			<div class="hidden md:block">
				<enhanced:img
					class="h-41 w-full rounded-nf-lg object-cover"
					src="#lib/assets/figma/branch.jpg?w=180;240;300;480;600"
					sizes="clamp(11.25rem, calc(22vw - 1rem), 18.75rem)"
					alt="Pintu masuk cabang Bimbel Nurul Fikri"
					loading="lazy"
				/>
			</div>
			<div class="grid content-center justify-items-start gap-nf-gap-tight">
				<p class="hidden text-nf-label-small text-nf-text-link md:block">LOKASI NF</p>
				<h2 class="card-title text-nf-text-primary">Cari cabang terdekat</h2>
				<p>Lihat pilihan cabang NF di kota atau wilayahmu.</p>
			</div>
			<Button variant="outline" class="max-md:w-full" href="https://www.bimbelnurulfikri.id/lokasi">
				Lihat lokasi cabang <span aria-hidden="true">→</span>
			</Button>
		</section>
	</div>
</main>
