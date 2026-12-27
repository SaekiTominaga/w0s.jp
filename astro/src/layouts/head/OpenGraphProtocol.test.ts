import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { describe, expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import OpenGraphProtocol from './OpenGraphProtocol.astro';

const container = await AstroContainer.create({
	astroConfig: {
		site: 'http://test.example.com',
	},
});

test('normal', async () => {
	const result = await container.renderToString(OpenGraphProtocol, {
		props: {
			structuredData: {
				title: 'title',
				image: new URL('http://example.com/image.png'),
			},
			siteName: 'Site',
			pagePath: '/path/to',
		},
	});

	const $root = parse(result);

	expect($root.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe('title');
	expect($root.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe('article');
	expect($root.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe('http://example.com/image.png');
	expect($root.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe('http://test.example.com/path/to');
	expect($root.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('ja_JP');
	expect($root.querySelector('meta[property="og:site_name"]')?.getAttribute('content')).toBe('Site');
	expect($root.querySelector('meta[property="og:description"]')).toBeNull();
});

describe('og:type', () => {
	test('empty', async () => {
		const result = await container.renderToString(OpenGraphProtocol, {
			props: {
				structuredData: {
					image: new URL('http://example.com/image.png'),
				},
				pagePath: '',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe('article');
	});

	test('website', async () => {
		const result = await container.renderToString(OpenGraphProtocol, {
			props: {
				structuredData: {
					type: 'website',
					image: new URL('http://example.com/image.png'),
				},
			},
		});

		const $root = parse(result);

		expect($root.querySelector('meta')).toBeNull();
	});

	test('profile', async () => {
		const result = await container.renderToString(OpenGraphProtocol, {
			props: {
				structuredData: {
					type: 'profile',
					image: new URL('http://example.com/image.png'),
				},
				pagePath: '',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe('profile');
	});

	test('no image', async () => {
		const result = await container.renderToString(OpenGraphProtocol, {
			props: {
				structuredData: {
					type: 'profile',
				},
				pagePath: '',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('meta')).toBeNull();
	});
});

describe('og:image', () => {
	test('ImageMetadata', async () => {
		const result = await container.renderToString(OpenGraphProtocol, {
			props: {
				structuredData: {
					type: 'profile',
					image: {
						src: '/image.png',
					},
				},
				pagePath: '',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe('http://test.example.com/image.png');
	});
});

describe('og:type', () => {
	test('specify', async () => {
		const result = await container.renderToString(OpenGraphProtocol, {
			props: {
				structuredData: {
					image: new URL('http://example.com/image.png'),
					description: 'description',
				},
				pagePath: '',
			},
		});

		const $root = parse(result);

		expect($root.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe('description');
	});
});
