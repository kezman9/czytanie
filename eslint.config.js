import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

// Granice modułów. Opis: docs/ARCHITECTURE.md
const layers = {
  // Oba wzorce: import przez index ('../data') i konkretnego pliku ('../data/words').
  data: ['**/data', '**/data/**'],
  hooks: ['**/hooks', '**/hooks/**'],
  components: ['**/components', '**/components/**'],
  text: ['**/text', '**/text/**'],
  exercises: ['**/exercises', '**/exercises/**'],
  progress: ['**/progress', '**/progress/**'],
  storage: ['**/storage', '**/storage/**'],
  speech: ['**/speech', '**/speech/**'],
}
const react = ['react', 'react-dom', 'react/**', 'react-dom/**', '@dnd-kit/**']
const services = ['text', 'exercises', 'progress', 'storage', 'speech']

const forbid = (files, group, message) => ({
  files: [files],
  ignores: ['**/*.test.{ts,tsx}'],
  rules: { 'no-restricted-imports': ['error', { patterns: [{ group: group.flat(2), message }] }] },
})
const others = (self, allowed = []) =>
  services.filter((s) => s !== self && !allowed.includes(s)).map((s) => layers[s])

export default tseslint.config(
  { ignores: ['dist', 'dev-dist', 'coverage', 'node_modules'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { files: ['scripts/**'], languageOptions: { globals: { Buffer: 'readonly', console: 'readonly', URL: 'readonly' } } },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'error' },
  },
  forbid('src/types/**', ['../**', ...react], 'types nie zależy od niczego.'),
  forbid(
    'src/data/**',
    [...react, layers.hooks, layers.components, '**/services/**'],
    'data może importować tylko types.',
  ),
  ...services.map((s) =>
    forbid(
      `src/services/${s}/**`,
      [...react, layers.data, layers.hooks, layers.components, ...others(s, s === 'exercises' ? ['text'] : [])],
      `services/${s}: dane przekazuj argumentem; zobacz docs/ARCHITECTURE.md.`,
    ),
  ),
  forbid('src/hooks/**', [layers.components], 'hooks nie zna komponentów.'),
  forbid(
    'src/components/**',
    [layers.data, '**/services/**'],
    'components korzysta z serwisów i danych przez hooks.',
  ),
)
