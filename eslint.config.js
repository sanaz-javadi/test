const js = require('@eslint/js');
const prettier = require('eslint-config-prettier');
const prettierPlugin = require('eslint-plugin-prettier');

module.exports = [
  {
    ignores: [
      'node_modules',
      'dist',
      'build',
      'coverage',
      '.git',
      '*.lock',
      '*.min.js',
      'public',
      'client/build',
      'server/node_modules'
    ]
  },
  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        console: 'readonly',
        process: 'readonly',
        Buffer: 'readonly',
        require: 'readonly',
        setTimeout: 'readonly',
        setInterval: 'readonly',
        clearTimeout: 'readonly',
        clearInterval: 'readonly',
        setImmediate: 'readonly',
        clearImmediate: 'readonly'
      }
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-console': 'off',
      'no-unused-vars': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: 'error',
      'no-implicit-coercion': 'error',
      curly: 'error',
      'brace-style': 'error',
      'no-multi-spaces': 'error',
      semi: 'error',
      indent: ['error', 2],
      'comma-dangle': ['error', 'never'],
      'object-shorthand': 'error',
      'quote-props': ['error', 'as-needed']
    }
  },
  {
    files: ['**/*.jsx'],
    rules: {
      'no-console': 'off'
    }
  },
  {
    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      ...prettier.rules,
      'prettier/prettier': 'warn'
    }
  }
];
