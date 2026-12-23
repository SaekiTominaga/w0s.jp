import config from '@w0s/oxlint-config/browser';
import { defineConfig } from 'oxlint';

export default defineConfig({
	extends: [config],
	overrides: [
		{
			files: ['src/analytics.ts'],
			rules: {
				'no-implicit-globals': 'off',
				'no-multi-assign': 'off',
				'no-underscore-dangle': 'off',
				'no-var': 'off',
			},
		},
		{
			files: ['src/w0s.ts'],
			rules: {
				'typescript/no-misused-promises': 'off',
				'typescript/strict-void-return': 'off',
			},
		},
	],
});
