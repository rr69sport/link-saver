import { defineConfig, globalIgnores } from 'eslint/config'
import js from '@eslint/js'
import globals from 'globals'
import ts from 'typescript-eslint'
import astro from 'eslint-plugin-astro'
import svelte from 'eslint-plugin-svelte'

import svelteConfig from './svelte.config.js'

export default defineConfig([
  globalIgnores(['dist/**', '.astro/**', 'node_modules/**']),
  js.configs.recommended,
  ts.configs.recommended,
  astro.configs.recommended,
  astro.configs['jsx-a11y-recommended'],
  svelte.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser },
      parserOptions: {
        // Keep it equal for TypeScript and Svelte files
        extraFileExtensions: ['.svelte']
      }
    }
  },
  {
    // Astro generates this reference
    files: ['src/env.d.ts'],
    rules: { '@typescript-eslint/triple-slash-reference': 'off' }
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        parser: ts.parser,
        svelteConfig
      }
    }
  }
])
