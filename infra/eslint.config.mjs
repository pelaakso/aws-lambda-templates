import js from '@eslint/js';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';

export default [
  {
    ignores: ['**/cdk.out/', '**/node_modules/'],
  },
  js.configs.recommended,
  ...typescriptEslint.configs['flat/recommended'],
  {
    languageOptions: {
      globals: globals.node,
    },
  },
  prettierRecommended,
];
