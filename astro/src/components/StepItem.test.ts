import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { describe, expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import StepItem from './StepItem.astro';

const container = await AstroContainer.create();

describe('attribute', () => {
	test('minimum attributes', async () => {
		const result = await container.renderToString(StepItem, {
			props: {
				label: 'label',
			},
			slots: {
				default: '',
			},
		});

		const $root = parse(result);

		const $li = $root.querySelector('li');
		const $em = $root.querySelector('em');

		expect($li?.getAttribute('hidden')).toBeUndefined();
		expect($li?.textContent.trim()).toBe('label');
		expect($em).toBeNull();
	});

	test('all attributes', async () => {
		const result = await container.renderToString(StepItem, {
			props: {
				label: 'label',
				current: true,
				hidden: true,
				jsClassName: 'class',
			},
			slots: {
				default: '',
			},
		});

		const $root = parse(result);

		const $li = $root.querySelector('li');
		const $em = $root.querySelector('em');

		expect($li?.getAttribute('hidden')).toBe('');
		expect($em).not.toBeNull();
		expect($em?.textContent).toBe('label');
	});
});
