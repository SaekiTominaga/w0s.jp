import image from '@image/info_profile.jpg';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import Book from './Book.astro';

test('item count', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(Book, {
		props: {
			sectionDepth: 1,
			items: [
				{
					title: 'title1',
					details: 'details1',
					link: 'path/to1',
					image: {
						src: image,
						alt: 'alt text1',
						width: 100,
						height: 200,
					},
				},
				{
					title: 'title2',
					details: 'details2',
					link: 'path/to2',
					image: {
						src: image,
						alt: 'alt text2',
						width: 100,
						height: 200,
					},
				},
			],
			pagePath: 'path/to',
		},
	});

	const $root = parse(result);

	expect($root.querySelectorAll('.book > *').length).toBe(2);
});

test('self page', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(Book, {
		props: {
			sectionDepth: 1,
			items: [
				{
					title: 'title1',
					details: 'details1',
					link: 'path/to1',
					image: {
						src: image,
						alt: 'alt text1',
						width: 100,
						height: 200,
					},
				},
				{
					title: 'title2',
					details: 'details2',
					link: 'path/to2',
					image: {
						src: image,
						alt: 'alt text2',
						width: 100,
						height: 200,
					},
				},
			],
			pagePath: 'path/to1',
		},
	});

	const $root = parse(result);

	expect($root.querySelectorAll('.book > *').length).toBe(1);
	expect($root.querySelector('.book .title')?.textContent).toBe('title2');
});
