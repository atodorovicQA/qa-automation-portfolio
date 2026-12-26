import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  {
    ignores: ['node_modules/', 'playwright-report/', 'test-results/', 'blob-report/', 'all-blob-reports/', '.auth/', '.github/modernize/'],
  },

  // General TypeScript rules
  ...tseslint.configs.recommended,

  // Playwright rules for test files, e.g. missing await, tests without assertions, focused or skipped tests
  {
    ...playwright.configs['flat/recommended'],
    files: ['tests/**/*.ts'],
  },

  // Type-aware rule: a promise that is neither awaited nor returned is an error
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
    },
  },
);
