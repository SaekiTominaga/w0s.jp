import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { describe, expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import DocMagazine from './DocMagazine.astro';

describe('attribute', () => {
	test('minimum attributes', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocMagazine, {
			props: {
				name: 'magazine name',
				article: 'article name',
				pages: [1],
			},
		});

		const $root = parse(result);

		const $a = $root.querySelector('.doc > a');
		const $name = $root.querySelector('.name');
		const $date = $root.querySelector('.date');
		const $no = $root.querySelector('.no');
		const $article = $root.querySelector('.article');
		const $author = $root.querySelector('.author');
		const $pages = $root.querySelector('.pages');

		expect($a).toBeNull();
		expect($name?.textContent).toBe('magazine name');
		expect($date).toBeNull();
		expect($no).toBeNull();
		expect($article?.textContent).toBe('「article name」');
		expect($author).toBeNull();
		expect($pages?.textContent).toBe('p.1');
	});

	test('all attributes', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocMagazine, {
			props: {
				name: 'magazine name',
				date: '2000-01',
				no: 1,
				article: 'article name',
				authors: ['John Smith', 'Jane Doe'],
				pages: [1],
				url: '/path/to',
			},
		});

		const $root = parse(result);

		const $a = $root.querySelector('.doc > a');
		const $name = $root.querySelector('.name');
		const $date = $root.querySelector('.date');
		const $no = $root.querySelector('.no');
		const $article = $root.querySelector('.article');
		const $author = $root.querySelector('.author');
		const $pages = $root.querySelector('.pages');

		expect($a?.getAttribute('href')).toBe('/path/to');
		expect($name?.textContent).toBe('magazine name');
		expect($date?.textContent).toBe('2000-01');
		expect($no?.textContent).toBe('No.1');
		expect($article?.textContent).toBe('「article name」');
		expect($author?.textContent).toBe('（John Smith、Jane Doe）');
		expect($pages?.textContent).toBe('p.1');
	});
});

describe('no', () => {
	test('multiple', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocMagazine, {
			props: {
				name: 'magazine name',
				no: [1, 2],
				article: 'article name',
				pages: [1],
			},
		});

		const $root = parse(result);

		expect($root.querySelector('.no')?.textContent).toBe('No.1・2');
	});
});

describe('pages', () => {
	test('multiple', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocMagazine, {
			props: {
				name: 'magazine name',
				article: 'article name',
				pages: [1, 2],
			},
		});

		const $root = parse(result);

		expect($root.querySelector('.pages')?.textContent).toBe('pp.1–2');
	});
});
