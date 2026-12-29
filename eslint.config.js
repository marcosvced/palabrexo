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
    'no-restricted-globals': [
      'error',
      { name: 'global', message: 'Use `globalThis` instead.' },
      { name: 'self', message: 'Use `globalThis` instead.' },
      { name: 'setTimeout', message: 'El dominio no gestiona tiempo; hazlo en presentación.' },
      { name: 'setInterval', message: 'El dominio no gestiona tiempo; hazlo en presentación.' },
      { name: 'crypto', message: 'El dominio no genera ids; recíbelos o inyecta un generador.' },
      { name: 'fetch', message: 'Usa un repositorio.' },
      { name: 'window', message: 'El dominio no conoce el navegador.' },
      { name: 'document', message: 'El dominio no conoce el navegador.' },
    ],
  },
})
