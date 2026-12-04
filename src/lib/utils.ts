import { createCn } from 'cn/config';

// Register the NF theme scales so class overrides merge with the matching utilities.
export const cn = createCn({
	extend: {
		theme: {
			text: [(value) => /^nf-(display|heading|body|caption|label)-/.test(value)],
			font: ['nf-body', 'nf-heading'],
			radius: ['nf-sm', 'nf-md', 'nf-lg', 'nf-xl'],
			spacing: ['nf-padding-control-inline', 'nf-padding-control-block', 'nf-target-min']
		}
	}
});

export type WithElementRef<Props, Element extends HTMLElement = HTMLElement> = Props & {
	ref?: Element | null;
};
