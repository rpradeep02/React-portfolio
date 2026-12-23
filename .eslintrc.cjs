module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', 'dist-e2e', '.eslintrc.cjs', 'playwright-report', 'test-results', 'lighthouse-report'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // A leading underscore marks a value that is deliberately left unused.
    'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
  },
  overrides: [
    {
      // React Three Fiber elements take three.js properties, not HTML ones.
      files: ['src/components/canvas/**/*.jsx'],
      rules: { 'react/no-unknown-property': 'off' },
    },
    {
      // Files that run in Node.
      files: ['*.config.js', 'scripts/**/*.js', 'tests/**/*.js', 'server/**/*.js', 'api/**/*.js'],
      env: { node: true },
    },
  ],
}
