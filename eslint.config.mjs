// eslint.config.mjs
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
  // Apply the base ESLint recommended rules
  eslint.configs.recommended,

  // Apply the TypeScript ESLint recommended rules
  ...tseslint.configs.recommended,

  // Optional: Add specific configurations for TypeScript files
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      // This is necessary for ESLint to parse TypeScript syntax
      parser: tseslint.parser,
      parserOptions: {
        // Optional: enable type-aware linting if you have a tsconfig.json
        // project: true,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    // Optional: Add custom rules or overrides here
    rules: {
      // Example rule override
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          args: 'after-used',
          ignoreRestSiblings: true,
          varsIgnorePattern: '^_', // ignore variables starting with "_"
          argsIgnorePattern: '^_', // ignore args starting with "_"
        },
      ]
    },
  },

  // Optional: Ignore specific files or directories
  {
    ignores: ['dist/**', 'build/**', 'node_modules/**', '.next/**'],
  },
];
