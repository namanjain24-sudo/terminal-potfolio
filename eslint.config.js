import js from '@eslint/js'
import globals from 'globals'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

/*
 * eslint-plugin-react is here for one rule that was missing: `jsx-uses-vars`.
 *
 * Without it `no-unused-vars` cannot see a variable used inside JSX, so every
 * `import { motion }` followed by `<motion.div>` was reported as an unused
 * import. That was nine of the fifteen errors this config produced, and they
 * were all wrong — deleting those imports would have broken the site.
 *
 * A linter that cries wolf nine times out of fifteen is worse than no linter,
 * because nobody can tell the two real problems from the noise. They are both
 * fixed now, and `npm run lint` is clean, so the next error it reports means
 * something.
 */
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: { react },
    settings: { react: { version: 'detect' } },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      // The missing piece: without this, a variable used only inside JSX
      // looks unused to no-unused-vars.
      'react/jsx-uses-vars': 'error',
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
])
