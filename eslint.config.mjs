import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
  {
    // Camada de front: só pode falar com o backend via services.
    files: ['app/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@/src/prisma/db',
              message: 'Acesse dados via backend/services, nunca o client de DB direto.',
            },
            {
              name: '@/src/backend/db/client',
              message: 'Acesse dados via backend/services, nunca o client de DB direto.',
            },
            {
              name: 'fs/promises',
              message: 'File system fica em backend/storage.',
            },
            {
              name: 'mercadopago',
              message: 'SDK do MercadoPago fica em backend/payments.',
            },
            {
              name: 'resend',
              message: 'SDK do Resend fica em backend/email.',
            },
          ],
          patterns: [
            {
              group: ['@/src/backend/repos/*'],
              message: 'Acesse dados via backend/services, nunca repos diretamente.',
            },
          ],
        },
      ],
    },
  },
  {
    // Boundary do ORM: contrato Prisma exige casts (Varchar<50> etc.) e SQL bruto.
    files: ['src/backend/db/**/*.ts', 'src/backend/repos/**/*.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
])

export default eslintConfig
