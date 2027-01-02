import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

/* 更新情報 */
const updateSchema = z.object({
	updated: z.coerce.date(),
	content: z.string(),
});

export const collections = {
	updateKumeta: defineCollection({
		loader: file('update/kumeta.yaml'),
		schema: updateSchema,
	}),
	updateMadoka: defineCollection({
		loader: file('update/madoka.yaml'),
		schema: updateSchema,
	}),
	updateTokyu: defineCollection({
		loader: file('update/tokyu.yaml'),
		schema: updateSchema,
	}),
};
