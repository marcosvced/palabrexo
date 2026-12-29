import antfu from '@antfu/eslint-config'

export default antfu({}, {
  files: ['src/core/**/domain/**/*.ts'],
  rules: {
    'no-restricted-imports': ['error', {
      patterns: [
        { group: ['**/infrastructure/**', '**/presentation/**', '**/src/lib/**', '**/lib/**'], message: 'El dominio no puede depender de capas externas.' },
        { group: ['vue', 'pinia', 'nuxt', 'nuxt/**', '#app', '#app/**', '#imports', '@vue/*', '@pinia/*'], message: 'El dominio no puede depender del framework.' },
      ],
    }],
  },
})
