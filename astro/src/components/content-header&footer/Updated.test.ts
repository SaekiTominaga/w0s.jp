import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import Updated from './Updated.astro';

test('base', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(Updated, {
		props: {
			date: '2000-01-02',
		},
	});

	const $root = parse(result);

	expect($root.querySelector('.updated')?.textContent).toBe('2000年1月2日更新');
	expect($root.querySelector('.updated > time')?.getAttribute('datetime')).toBe('2000-01-02');
});
