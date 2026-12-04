<script module lang="ts">
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { tv, type VariantProps } from 'tailwind-variants/lite';
	import { cn, type WithElementRef } from '#lib/utils.js';

	export const buttonVariants = tv({
		base: [
			'min-h-nf-target-min min-w-nf-target-min cursor-pointer font-nf-body text-nf-label-default wrap-anywhere',
			'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
			// Use a light gap so the focus indicator is also visible on dark surfaces.
			'focus-visible:ring-(length:--nf-focus-offset) focus-visible:ring-nf-surface-default focus-visible:outline-(length:--nf-focus-width) focus-visible:outline-offset-(--nf-focus-offset) focus-visible:outline-nf-border-focus'
		],
		variants: {
			variant: {
				primary: 'bg-nf-surface-hero text-nf-text-on-hero',
				highlight: 'bg-nf-brand-highlight text-nf-brand-on-highlight',
				outline: 'border border-nf-border-subtle bg-nf-surface-default text-nf-text-link',
				'outline-on-hero': 'border border-nf-sky-300 text-nf-text-on-hero',
				link: 'inline-flex items-center gap-1.5 text-nf-text-link not-aria-disabled:not-disabled:hover:underline',
				navigation:
					'grid place-items-center rounded-nf-sm px-1 py-2 text-center md:px-nf-padding-control-inline'
			}
		},
		compoundVariants: [
			{
				variant: ['primary', 'highlight', 'outline', 'outline-on-hero'],
				class:
					'inline-flex items-center justify-center gap-1.5 rounded-nf-md px-nf-padding-control-inline py-nf-padding-control-block text-center not-aria-disabled:not-disabled:hover:brightness-93 not-aria-disabled:not-disabled:active:brightness-90'
			}
		],
		defaultVariants: { variant: 'primary' }
	});

	export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];

	type ButtonElement = HTMLAnchorElement | HTMLButtonElement;

	export type ButtonProps = WithElementRef<
		HTMLButtonAttributes & HTMLAnchorAttributes,
		ButtonElement
	> & {
		variant?: ButtonVariant;
	};
</script>

<script lang="ts">
	let {
		class: className,
		variant,
		ref = $bindable(null),
		href,
		type,
		disabled,
		children,
		onclick,
		...restProps
	}: ButtonProps = $props();

	const classes = $derived(cn(buttonVariants({ variant: variant ?? undefined }), className));

	function attachRef(element: ButtonElement) {
		ref = element;
		return () => {
			ref = null;
		};
	}
</script>

{#if href != null}
	<!-- eslint-disable svelte/no-navigation-without-resolve -- Callers pass resolved internal paths or external destinations. -->
	<a
		{...restProps}
		{@attach attachRef}
		data-slot="button"
		class={classes}
		href={disabled ? undefined : href}
		aria-disabled={disabled || restProps['aria-disabled']}
		role={disabled ? 'link' : restProps.role}
		tabindex={disabled ? -1 : restProps.tabindex}
		onclick={disabled ? undefined : onclick}
	>
		{@render children?.()}
	</a>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{:else}
	<button
		{...restProps}
		{@attach attachRef}
		data-slot="button"
		class={classes}
		type={type ?? 'button'}
		{disabled}
		{onclick}
	>
		{@render children?.()}
	</button>
{/if}
