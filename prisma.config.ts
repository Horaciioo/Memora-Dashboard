import { defineConfig, env } from 'prisma/config'

// Prisma 7 skips .env loading
try {
  process.loadEnvFile()
} catch {
  // No .env file
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: env('DATABASE_URL'),
  },
  migrations: {
    path: 'prisma/migrations',
    seed: 'node prisma/seed.ts',
  },
})
