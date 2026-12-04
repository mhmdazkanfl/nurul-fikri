<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Button } from './ui/button/index.js';

	let { placement }: { placement: 'header' | 'footer' } = $props();

	const navigation = [
		{ route: '/', label: 'Beranda' },
		{ route: '/tentang-kami', label: 'Tentang Kami' },
		{ route: '/hubungi-kami', label: 'Hubungi Kami' }
	] as const;
</script>

<nav
	class="grid grid-cols-1 gap-1 min-[18rem]:grid-cols-3 md:flex md:gap-nf-gap-tight"
	aria-label={placement === 'footer' ? 'Navigasi footer' : 'Navigasi utama'}
>
	{#each navigation as item (item.route)}
		<Button
			variant="navigation"
			class={placement === 'footer'
				? 'text-nf-label-small hover:bg-nf-text-on-hero/12'
				: 'hover:bg-nf-surface-brand-subtle hover:text-nf-text-link aria-[current=page]:bg-nf-surface-brand-subtle aria-[current=page]:text-nf-text-link'}
			href={resolve(item.route)}
			aria-current={page.route.id === item.route ? 'page' : undefined}
		>
			{item.label}
		</Button>
	{/each}
</nav>
