import image from '@image/info_profile.jpg';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { describe, expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import BookItem from './BookItem.astro';

test('minimum attribute', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(BookItem, {
		props: {
			sectionDepth: 1,
			title: 'title',
			details: 'details',
			link: 'path/to',
			image: {
				src: image,
				alt: 'alt text',
				width: 100,
				height: 200,
			},
		},
	});

	const $root = parse(result);

	const $title = $root.querySelector('.title');
	const $summary = $root.querySelector('.summary');
	const $details = $root.querySelector('.details');
	const $link = $root.querySelector('.link');
	const $image = $root.querySelector('.image');

	expect($title?.tagName).toBe('H2');
	expect($title?.textContent).toBe('title');
	expect($title?.querySelector('cite')).not.toBeNull();
	expect($summary).toBeNull();
	expect($details?.innerHTML).toBe('details');
	expect($link?.querySelector('a')?.getAttribute('href')).toBe('path/to');
	expect($link?.textContent).toBe('紹介ページ');
	expect($image?.querySelector('img')).not.toBeNull();
});

test('summary', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(BookItem, {
		props: {
			sectionDepth: 1,
			title: 'title',
			summary: 'summary',
			details: 'details',
			link: 'link text',
			image: {
				src: image,
				alt: 'alt text',
				width: 100,
				height: 200,
			},
		},
	});

	const $root = parse(result);

	const $summary = $root.querySelector('.summary');

	expect($summary?.textContent).toBe('summary');
	expect($summary?.querySelector('b')).not.toBeNull();
});

describe('link', () => {
	test('amazon', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(BookItem, {
			props: {
				sectionDepth: 1,
				title: 'title',
				link: 'https://www.amazon.co.jp/dp/foo',
				image: {
					src: image,
					alt: 'alt text',
					width: 100,
					height: 200,
				},
			},
		});

		expect(parse(result).querySelector('.link')?.textContent).toBe('Amazon 商品ページ');
	});

	test('blog', async () => {
		const container = await AstroContainer.create();
		const result = await container.renderToString(BookItem, {
			props: {
				sectionDepth: 1,
				title: 'title',
				link: 'https://blog.w0s.jp/entry/foo',
				image: {
					src: image,
					alt: 'alt text',
					width: 100,
					height: 200,
				},
			},
		});

		expect(parse(result).querySelector('.link > a')?.textContent).toBe('告知記事');
	});
});
