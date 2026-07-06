import {
  defineConfigWithVueTs,
  vueTsConfigs
} from '@vue/eslint-config-typescript'

import { globalIgnores } from 'eslint/config'
import skipFormatting from 'eslint-config-prettier/flat'
import perfectionist from 'eslint-plugin-perfectionist'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import tsdoc from 'eslint-plugin-tsdoc'
import unusedImports from 'eslint-plugin-unused-imports'
import pluginVue from 'eslint-plugin-vue'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    files: ['**/*.{vue,ts,mts,tsx}'],
    name: 'app/files-to-lint'
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommendedTypeChecked,
  perfectionist.configs['recommended-natural'],
  skipFormatting,

  {
    files: ['**/*.{vue,ts,mts,tsx}'],
    plugins: {
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          disallowTypeAnnotations: false,
          fixStyle: 'inline-type-imports',
          prefer: 'type-imports'
        }
      ],
      '@typescript-eslint/explicit-module-boundary-types': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-inferrable-types': [
        'warn',
        {
          ignoreParameters: false,
          ignoreProperties: false
        }
      ],
      '@typescript-eslint/no-unsafe-argument': 'warn',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'arrow-body-style': ['warn', 'as-needed'],
      curly: ['warn', 'all'],
      eqeqeq: [
        'error',
        'always',
        {
          null: 'ignore'
        }
      ],
      'func-style': ['warn', 'expression'],
      'no-console': [
        'warn',
        {
          allow: ['warn', 'error']
        }
      ],
      'no-lonely-if': 'warn',
      'no-restricted-syntax': [
        'warn',
        {
          message: 'Avoid `export default` on declarations.',
          selector: 'ExportDefaultDeclaration > FunctionDeclaration'
        }
      ],
      'no-self-compare': 'error',
      'no-template-curly-in-string': 'error',
      'no-unused-vars': 'off',
      'no-useless-rename': 'warn',
      'object-shorthand': ['warn', 'always'],
      'padding-line-between-statements': [
        'warn',
        {
          blankLine: 'always',
          next: '*',
          prev: 'directive'
        },
        {
          blankLine: 'any',
          next: 'directive',
          prev: 'directive'
        },
        {
          blankLine: 'always',
          next: 'return',
          prev: '*'
        },
        {
          blankLine: 'always',
          next: ['do', 'for', 'if', 'switch', 'try', 'while', 'with'],
          prev: '*'
        },
        {
          blankLine: 'always',
          next: '*',
          prev: ['do', 'for', 'if', 'switch', 'try', 'while', 'with']
        }
      ],
      'perfectionist/sort-imports': 'off',
      'prefer-template': 'warn',
      quotes: [
        'warn',
        'single',
        {
          avoidEscape: true
        }
      ],
      'simple-import-sort/imports': [
        'warn',
        {
          groups: [
            // `import type` appends \\u0000 for grouping;
            // include it so Vue/Pinia stay in these buckets and above `^[a-z]` packages.
            ['^vue(\\u0000)?$', '^vue-router(\\u0000)?$', '^@vue/'],
            ['^pinia(\\u0000)?$'],
            ['^[a-z]'],
            ['^@'],
            ['^@/app/'],
            ['^@/pages/'],
            ['^@/widgets/'],
            ['^@/features/'],
            ['^@/entities/'],
            ['^@/shared/'],
            ['^@/'],
            ['\\/enums$', '\\.enum$'],
            ['\\/types$', '\\.type$'],
            ['\\/constants$', '\\.const$'],
            ['\\/configs$', '\\.config$'],
            ['\\/schemas$', '\\.schema$'],
            ['\\/mocks$', '\\.mock$'],
            ['\\/data$', '\\.data$'],
            ['\\/utils$', '\\.util$'],
            ['\\/services$', '\\.service$'],
            ['\\/stores$', '\\.store$'],
            ['\\/composables$', '^\\.\\.*/use[A-Z].*$', '^\\.*/use[A-Z].*$'],
            ['^\\.\\.(?!/?$)', '^\\.(?!/?$)'],
            ['^'],
            ['^.+\\.(module\\.)?s?css$'],
            ['^\\u0000']
          ]
        }
      ],
      'unused-imports/no-unused-imports': 'warn',
      'unused-imports/no-unused-vars': [
        'warn',
        {
          args: 'after-used',
          argsIgnorePattern: '^_',
          vars: 'all',
          varsIgnorePattern: '^_'
        }
      ],
      'vue/attributes-order': [
        'error',
        {
          alphabetical: true
        }
      ],
      'vue/block-lang': [
        'error',
        {
          script: {
            lang: 'ts'
          },
          style: {
            lang: 'scss'
          }
        }
      ],
      'vue/block-order': [
        'error',
        {
          order: ['script', 'template', 'style']
        }
      ],
      'vue/enforce-style-attribute': [
        'error',
        {
          allow: ['scoped']
        }
      ]
    }
  },
  {
    files: ['**/*.{ts,mts,tsx,vue}'],
    plugins: {
      tsdoc
    },
    rules: {
      'tsdoc/syntax': 'warn'
    }
  },
  {
    files: ['**/*.vue'],
    rules: {
      'vue/html-self-closing': [
        'error',
        {
          html: {
            component: 'always',
            normal: 'always',
            void: 'any'
          },
          math: 'always',
          svg: 'always'
        }
      ]
    }
  }
)
