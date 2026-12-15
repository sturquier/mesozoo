// https://docs.expo.dev/guides/using-eslint/
const stylistic = require('@stylistic/eslint-plugin');
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');
const boundaries = require('eslint-plugin-boundaries');
const { strict } = require('eslint-plugin-boundaries/config');

// Package restrictions. A block's no-restricted-imports replaces the previous one instead of
// merging, so every block below lists all the restrictions that apply to it from these constants.
const reactNativeText = {
  name: 'react-native',
  importNames: ['Text'],
  message: "Use Text from '@/shared/ui': React Native's Text ignores the theme.",
};
const reactOrExpo = {
  group: ['react', 'react-*', 'expo', 'expo-*', '@expo/*'],
  message: 'model/ segments are pure: no React, no Expo, no I/O.',
};

// Feature-Sliced Design layers (ARCHITECTURE.md; this config is the reference). `app` is Expo
// Router's folder: the root layout plays FSD's app layer, the routes play its pages.
const architecture = {
  files: ['src/**/*.{ts,tsx}'],
  plugins: { boundaries },
  settings: {
    ...strict.settings,
    // Resolve the `@/` alias from tsconfig, so aliased and relative imports are checked alike.
    'import/resolver': { typescript: true },
    'boundaries/elements': [
      { type: 'app', pattern: 'src/app', partialMatch: false },
      { type: 'feature', pattern: 'src/features/*', capture: ['slice'], partialMatch: false },
      { type: 'entity', pattern: 'src/entities/*', capture: ['slice'], partialMatch: false },
      { type: 'shared', pattern: 'src/shared/*', capture: ['segment'], partialMatch: false },
    ],
  },
  rules: {
    // strict: every file must belong to an element, every local import must resolve to one.
    ...strict.rules,
    'boundaries/dependencies': [
      'error',
      {
        // Whitelist: a dependency not listed below is an error.
        default: 'disallow',
        policies: [
          {
            from: { element: { type: 'app' } },
            allow: { to: { element: { types: ['feature', 'entity', 'shared'] } } },
          },
          {
            from: { element: { type: 'feature' } },
            allow: { to: { element: { types: ['entity', 'shared'] } } },
          },
          {
            from: { element: { type: 'entity' } },
            allow: { to: { element: { type: 'shared' } } },
          },
          {
            // Shared has no slices: its segments may use each other (ui uses theme and i18n).
            from: { element: { type: 'shared' } },
            allow: { to: { element: { type: 'shared' } } },
          },
          {
            // Public API: slices and shared segments are imported through their index.ts; their
            // internal files stay private.
            disallow: {
              to: {
                element: { types: ['feature', 'entity', 'shared'], fileInternalPath: '!index.ts' },
              },
            },
            message: 'Import slices and shared segments through their index only.',
          },
          {
            // Any file may import files of its own element (last: overrides the rules above).
            allow: { dependency: { relationship: { to: 'internal' } } },
          },
        ],
      },
    ],
    // Not an architecture rule: an external import, so plain ESLint is the right tool.
    'no-restricted-imports': ['error', { paths: [reactNativeText] }],
  },
};

// Import order: packages, then '@/' aliases, then relative paths. Blocks separated by a blank line,
// alphabetical inside each block. Auto-fixed by `eslint --fix` (pre-commit hook).
const importOrder = {
  settings: {
    'import/internal-regex': '^@/',
  },
  rules: {
    'import/order': [
      'error',
      {
        groups: [['builtin', 'external'], 'internal', ['parent', 'sibling', 'index']],
        'newlines-between': 'always',
        alphabetize: { order: 'asc', caseInsensitive: true },
      },
    ],
  },
};

// Stricter TypeScript than expo's preset. no-floating-promises needs type information, hence the
// project service: an unhandled rejection is otherwise silent.
const typescript = {
  files: ['src/**/*.{ts,tsx}'],
  languageOptions: { parserOptions: { projectService: true } },
  rules: {
    '@typescript-eslint/explicit-module-boundary-types': 'error',
    '@typescript-eslint/no-floating-promises': 'error',
  },
};

module.exports = defineConfig([
  expoConfig,
  importOrder,
  architecture,
  typescript,
  {
    // model/ segments are pure: boundaries only checks local imports, so packages are listed here.
    files: ['src/*/*/model/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { paths: [reactNativeText], patterns: [reactOrExpo] }],
    },
  },
  {
    // shared/ui is where React Native's Text gets wrapped: every restriction except that one.
    files: ['src/shared/ui/**/*.{ts,tsx}'],
    rules: { 'no-restricted-imports': ['error', { paths: [] }] },
  },
  prettierConfig,
  {
    // Blank lines between steps, which Prettier never adds: before a return, after declarations
    // and after blocks. From ESLint Stylistic: ESLint core deprecated its formatting rules.
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'return' },
        { blankLine: 'always', prev: ['const', 'let'], next: '*' },
        { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
        { blankLine: 'always', prev: 'block-like', next: '*' },
      ],
    },
  },
  {
    ignores: ['dist/*', '.expo/*', 'expo-env.d.ts'],
  },
]);
