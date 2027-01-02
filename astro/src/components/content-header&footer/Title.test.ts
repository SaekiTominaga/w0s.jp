import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parse } from 'node-html-parser';
import { expect, test } from 'vitest';
// @ts-ignore: ts(2307)
import Title from './Title.astro';

test('minimum attributes', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(Title, {
		props: {
			title: 'title',
		},
	});

	const $root = parse(result);

	expect($root.querySelector('h1')?.textContent).toBe('title');
	expect($root.querySelector('.sub-heading')).toBeNull();
});

test('heading', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(Title, {
		props: {
			title: 'title',
			heading: 'heading',
		},
	});

	const $root = parse(result);

	expect($root.querySelector('h1')?.textContent).toBe('heading');
});

test('subHeading', async () => {
	const container = await AstroContainer.create();
	const result = await container.renderToString(Title, {
		props: {
			title: 'title',
			subHeading: 'subHeading',
		},
	});

	const $root = parse(result);

	expect($root.querySelector('h1')?.textContent).toBe('title（subHeading）');
	expect($root.querySelector('.sub-heading')?.textContent).toBe('（subHeading）');
});
