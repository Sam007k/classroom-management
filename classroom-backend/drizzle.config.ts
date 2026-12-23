import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'
import { env } from 'node:process'

config({ path: ['.env.local', '.env', '../.env.local', '../.env'], quiet: true })

export default defineConfig({
  schema: './src/schema/index.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: env.DATABASE_URL_UNPOOLED!,
  },
})
