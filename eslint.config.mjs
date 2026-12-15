import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const compat = new FlatCompat({
    baseDirectory: import.meta.dirname,
    recommendedConfig: js.configs.recommended,
});

export default tseslint.config(
    {
        ignores: ['node_modules/', 'dist/', 'example/'],
    },
    {
        files: ['**/*.ts'],
        extends: [
            js.configs.recommended,
            ...tseslint.configs.recommended,
            // eslint-config-chartjs only ships a legacy .eslintrc config
            ...compat.extends('chartjs'),
        ],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.jest,
            },
        },
        rules: {
            'object-curly-spacing': ['error', 'always'],
            'comma-dangle': ['error', 'always-multiline'],
            // no-undef is disabled because it doesn't work correctly with TypeScript
            'no-undef': 'off',
        },
    },
);
