import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { describe, expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import DocNewspaper from './DocNewspaper.astro';

test('attribute', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(DocNewspaper, {
		props: {
			name: 'newpaper',
			date: '2000-01-02',
			pages: [1],
			article: 'article',
		},
	});

	const $root = parse(result);

	const $name = $root.querySelector('.name');
	const $date = $root.querySelector('.date');
	const $pages = $root.querySelector('.pages');
	const $article = $root.querySelector('.article');

	expect($name?.textContent).toBe('newpaper');
	expect($date?.textContent).toBe('2000(平成12)年1月2日');
	expect($pages?.textContent).toBe('1面');
	expect($article?.textContent).toBe('「article」');
});

describe('pages', () => {
	test('multiple', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocNewspaper, {
			props: {
				name: 'newpaper name',
				date: '2000-01-02',
				pages: [1, 2],
				article: 'article',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('.pages')?.textContent).toBe('1–2面');
	});
});
