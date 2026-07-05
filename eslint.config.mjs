import recommended from 'eslint-config-agent/recommended';

export default [
  ...recommended,
  {
    ignores: ['build/', '.docusaurus/'],
  },
  {
    // tsconfig extends @docusaurus/tsconfig, which doesn't set strictNullChecks;
    // these rules require it to function and error on every file otherwise.
    rules: {
      '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'off',
      '@typescript-eslint/no-unnecessary-condition': 'off',
      '@typescript-eslint/no-useless-default-assignment': 'off',
    },
  },
];
