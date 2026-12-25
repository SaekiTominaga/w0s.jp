import { loadEnvFile } from 'node:process';
import URLSearchParamsCustomSeparator from '@w0s/urlsearchparams-custom-separator';
import { defineMiddleware } from 'astro:middleware';
import { parse } from 'node-html-parser';
import { format } from 'oxfmt';
import { getLogger } from '../logger.ts';
import { removeImageDefaultAttribute } from './image.ts';
import { adjustLinkStylesheetPosition } from './stylesheet.ts';

export const onRequest = defineMiddleware(async (context, next) => {
	loadEnvFile(!import.meta.env.DEV ? '../.env.production' : '../.env.development');

	/* Logger */
	const logger = getLogger(context.url.pathname);
	context.locals.logger = logger;

	if (!context.isPrerendered) {
		/* URLSearchParams */
		context.locals.requestParams = new URLSearchParamsCustomSeparator(context.url, [';']).searchParams;
	}

	const response = await next();
	const { status, statusText, headers } = response;

	const $root = parse(await response.text());

	if (!import.meta.env.DEV) {
		/* `<link rel="stylesheet">` の位置をまとめる */
		adjustLinkStylesheetPosition($root);
	}

	/* `<Image>` で自動的に設定される属性を回避するため <MyImage> でデフォルト属性を設定しているためそれらを削除 <https://docs.astro.build/en/reference/modules/astro-assets/#image-> */
	removeImageDefaultAttribute($root);

	const { code, errors } = await format('x.html', $root.innerHTML, {
		printWidth: 320,
		useTabs: true,
	});
	if (errors.length > 0) {
		logger.warn(errors.map((error) => `[${error.severity}] ${error.message.trim()}`).join(''));
	}

	const contentType = headers.get('Content-Type');
	if (contentType !== null && ['text/html'].includes(contentType)) {
		headers.set('Content-Type', `${contentType}; charset=utf-8`);
	}

	return new Response(code.replace(/^<!doctype html>/u, '<!DOCTYPE html>'), {
		status: status,
		statusText: statusText,
		headers: headers,
	});
});
