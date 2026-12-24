import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { describe, expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import DocOfficial from './DocOfficial.astro';

describe('attribute', () => {
	test('minimum attributes', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocOfficial, {
			props: {
				company: 'XX鉄道',
				date: '2000-01-02',
				url: 'http://example.com/path/to',
			},
		});

		const $root = parse(result);

		const $government = $root.querySelector('.government');
		const $a = $root.querySelector('.doc > a');
		const $company = $root.querySelector('.company');
		const $no = $root.querySelector('.no');
		const $date = $root.querySelector('.date');
		const $article = $root.querySelector('.article');

		expect($government?.textContent).toBe('【運輸省文書】');
		expect($a?.getAttribute('href')).toBe('http://example.com/path/to');
		expect($company?.textContent).toBe('XX鉄道');
		expect($no).toBeNull();
		expect($date?.textContent).toBe('2000(平成12)年1月2日');
		expect($date?.getAttribute('datetime')).toBe('2000-01-02');
		expect($article).toBeNull();
	});

	test('all attributes', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(DocOfficial, {
			props: {
				possess: 'tetsudo',
				company: 'XX鉄道',
				no: '発第1号',
				date: '2000-01-02',
				title: '工事の件',
				url: 'http://example.com/path/to',
			},
		});

		const $root = parse(result);

		const $government = $root.querySelector('.government');
		const $a = $root.querySelector('.doc > a');
		const $company = $root.querySelector('.company');
		const $no = $root.querySelector('.no');
		const $date = $root.querySelector('.date');
		const $article = $root.querySelector('.article');

		expect($government?.textContent).toBe('【運輸省文書】');
		expect($a?.getAttribute('href')).toBe('http://example.com/path/to');
		expect($company?.textContent).toBe('XX鉄道');
		expect($no?.textContent).toBe('発第1号');
		expect($date?.textContent).toBe('2000(平成12)年1月2日');
		expect($date?.getAttribute('datetime')).toBe('2000-01-02');
		expect($article?.textContent).toBe('「工事の件」');
	});
});

describe('possess', () => {
	describe('tetsudo', () => {
		test('鉄道院', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'tetsudo',
					company: 'XX鉄道',
					date: '1920-05-14',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【鉄道院文書】');
		});

		test('鉄道省', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'tetsudo',
					company: 'XX鉄道',
					date: '1920-05-15',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【鉄道省文書】');
		});

		test('運輸通信省', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'tetsudo',
					company: 'XX鉄道',
					date: '1943-11-01',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【運輸通信省文書】');
		});

		test('運輸省', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'tetsudo',
					company: 'XX鉄道',
					date: '1945-05-19',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【運輸省文書】');
		});

		test('国土交通省', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'tetsudo',
					company: 'XX鉄道',
					date: '2001-01-06',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【国土交通省文書】');
		});
	});

	describe('naimu', () => {
		test('内務省', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'naimu',
					company: 'XX鉄道',
					date: '1947-12-31',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【内務省文書】');
		});

		test('建設院', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'naimu',
					company: 'XX鉄道',
					date: '1948-01-01',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【建設院文書】');
		});

		test('建設省', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'naimu',
					company: 'XX鉄道',
					date: '1948-07-10',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【建設省文書】');
		});
	});

	describe('tokyo', () => {
		test('東京府', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'tokyo',
					company: 'XX鉄道',
					date: '1943-06-30',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【東京府文書】');
		});

		test('東京都', async () => {
			const container = await AstroContainer.create();
			const result = await container.renderToString(DocOfficial, {
				props: {
					possess: 'tokyo',
					company: 'XX鉄道',
					date: '1943-07-01',
					url: 'http://example.com/path/to',
				},
			});

			const $root = parse(result);

			expect($root.querySelector('.government')?.textContent).toBe('【東京都文書】');
		});
	});
});
