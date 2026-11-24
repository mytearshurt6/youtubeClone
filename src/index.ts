import 'dotenv/config'
import { drizzle } from 'drizzle-orm/neon-http' //it was node-postgres here

export const db = drizzle(process.env.DATABASE_URL!)
