import { config } from 'dotenv'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { env } from 'node:process'

config({ path: ['.env.local', '.env', '../.env.local', '../.env'], quiet: true })

const connectionString = env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set. Link this backend to Neon or add it to .env.local.')
}

export const pool = new Pool({ connectionString })

pool.on('error', (error) => {
  console.error('Postgres pool error:', error.message)
})

export const db = drizzle(pool)
