// eslint.config.js
// Reglas de ESLint 9 para la API (CS-219). El backend usa CommonJS (require / module.exports) y corre en Node.js.
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  { ignores: ['node_modules'] },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: globals.node, // process, __dirname, require...
    },
    rules: {
      // Un parámetro o dato con "_" inicial no se usa a propósito (igual que en el frontend)
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
];
