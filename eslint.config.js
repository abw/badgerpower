import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['html', 'modules'] },
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
      parserOptions: {
        ecmaFeatures: { jsx: true }
      }
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^React$' }],
      'indent': [
        'error',
        2,
        {
          offsetTernaryExpressions: true,
          SwitchCase: 1
        }
      ],
      'linebreak-style': ['error', 'unix'],
      'quotes': [
        'warn',
        'single',
        {
          avoidEscape: true,
          allowTemplateLiterals: true
        }
      ],
      'semi': ['error', 'never']
    }
  },
  {
    files: ['web/**/*.{js,jsx}'],
    languageOptions: {
      globals: globals.browser
    },
    plugins: {
      'react-hooks': reactHooks
    },
    rules: reactHooks.configs.recommended.rules
  }
]
