import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { describe, expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import DocBook from './DocBook.astro';

describe('attribute', () => {
	test('minimum attributes', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocBook, {
			props: {
				name: 'book name',
				authors: ['John Smith', 'Jane Doe'],
				year: 2000,
			},
		});

		const $root = parse(result);

		const $a = $root.querySelector('.doc > a');
		const $name = $root.querySelector('.name');
		const $author = $root.querySelector('.author');
		const $date = $root.querySelector('.date');
		const $article = $root.querySelector('.article');
		const $pages = $root.querySelector('.pages');

		expect($a).toBeNull();
		expect($name?.textContent).toBe('『book name』');
		expect($author?.textContent).toBe('John Smith、Jane Doe');
		expect($date?.textContent).toBe('2000年');
		expect($date?.getAttribute('datetime')).toBe('2000');
		expect($article).toBeNull();
		expect($pages).toBeNull();
	});

	test('all attributes', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocBook, {
			props: {
				name: 'book name',
				authors: ['John Smith', 'Jane Doe'],
				year: 2000,
				article: 'article name',
				pages: [1],
				url: '/path/to',
				linkScope: 'name',
			},
		});

		const $root = parse(result);

		const $a = $root.querySelector('.doc > a');
		const $name = $root.querySelector('.name');
		const $author = $root.querySelector('.author');
		const $date = $root.querySelector('.date');
		const $article = $root.querySelector('.article');
		const $pages = $root.querySelector('.pages');

		expect($a?.getAttribute('href')).toBe('/path/to');
		expect($name?.textContent).toBe('『book name』');
		expect($author?.textContent).toBe('John Smith、Jane Doe');
		expect($date?.textContent).toBe('2000年');
		expect($date?.getAttribute('datetime')).toBe('2000');
		expect($article?.textContent).toBe('「article name」');
		expect($pages?.textContent).toBe('p.1');
	});
});

describe('article', () => {
	test('multiple', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocBook, {
			props: {
				name: 'book name',
				authors: ['John Smith', 'Jane Doe'],
				year: 2000,
				article: ['article1', 'article2'],
			},
		});

		const $root = parse(result);

		expect($root.querySelector('.article')?.textContent).toBe('「article1 – article2」');
	});
});

describe('pages', () => {
	test('multiple', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocBook, {
			props: {
				name: 'book name',
				authors: ['John Smith', 'Jane Doe'],
				year: 2000,
				pages: [1, 2],
			},
		});

		const $root = parse(result);

		expect($root.querySelector('.pages')?.textContent).toBe('pp.1–2');
	});
});

describe('link scope', () => {
	test('name', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocBook, {
			props: {
				name: 'book name',
				authors: ['John Smith', 'Jane Doe'],
				year: 2000,
				article: 'article name',
				pages: [1],
				url: '/path/to',
				linkScope: 'name',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('.doc > a')?.textContent).toBe('『book name』（John Smith、Jane Doe　2000年）');
	});

	test('page', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocBook, {
			props: {
				name: 'book name',
				authors: ['John Smith', 'Jane Doe'],
				year: 2000,
				article: 'article name',
				pages: [1],
				url: '/path/to',
				linkScope: 'page',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('.doc > a')?.textContent).toBe('『book name』（John Smith、Jane Doe　2000年）「article name」p.1');
	});
});
