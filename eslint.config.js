import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['extension/lib/**', 'extension/engine/**', 'extension/pieces/**', 'extension/fonts/**', 'dist/**', 'node_modules/**', 'docs/**', 'store/**'] },
  js.configs.recommended,
  {
    files: ['extension/**/*.js'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.browser, chrome: 'readonly' } },
    rules: { 'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }], eqeqeq: ['error', 'always', { null: 'ignore' }], 'prefer-const': 'error', 'no-var': 'error', 'no-return-await': 'error', 'no-useless-return': 'error' },
  },
  {
    files: ['tests/**/*.mjs', 'scripts/**/*.mjs', 'eslint.config.js'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.node, ...globals.browser, chrome: 'readonly' } },
    rules: { 'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none' }] },
  },
  { files: ['web/**/*.js'], languageOptions: { sourceType: 'script', globals: { ...globals.browser, ...globals.serviceworker, chrome: 'writable', __FILES__: 'readonly' } } },
  { files: ['scripts/**/*.cjs'], languageOptions: { sourceType: 'commonjs', globals: { ...globals.node, ...globals.browser, chrome: 'readonly' } } },
];
