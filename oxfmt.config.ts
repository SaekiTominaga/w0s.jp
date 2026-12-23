import { defineConfig } from 'oxfmt';

export default defineConfig({
	singleQuote: true,
	ignorePatterns: ['/.github/ISSUE_TEMPLATE/*.md', '/frontend/static/madoka/slide/'],
	sortImports: {
		newlinesBetween: false,
	},
	overrides: [
		{
			files: ['*.astro', '*.html'],
			options: {
				printWidth: 320,
			},
		},
		{
			files: ['*.css'],
			options: {
				singleQuote: false,
			},
		},
	],
});
