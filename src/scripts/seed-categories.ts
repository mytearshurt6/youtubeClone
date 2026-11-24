import 'dotenv/config'
import { drizzle } from 'drizzle-orm/node-postgres'
import { eq } from 'drizzle-orm'
import { categories } from '@/db/schema'

const db = drizzle(process.env.DATABASE_URL!)

async function main() {
  console.log('Seeding categories!')

  const categoriesToInsert: (typeof categories.$inferInsert)[] = [
    { name: 'Cars and vehicles' },
    { name: 'Comedy' },
    { name: 'Education' },
    { name: 'Gaming' },
    { name: 'Entertainment' },
    { name: 'Film and animation' },
    { name: 'How-to and stylee' },
    { name: 'Music' },
    { name: 'News and politics' },
    { name: 'People and blogs' },
    { name: 'Pets and animals' },
    { name: 'Science and technology' },
    { name: 'Sports' },
    { name: 'Travel and events' },
  ]

  //try catch tutor
  try {
    await db.insert(categories).values(categoriesToInsert)
    console.log('New categories created!')

    const categoriesToLog = await db.select().from(categories)
    console.log('Getting all categories from the database: ', categoriesToLog)
    console.log('Categories seeded successfully')
  } catch (error) {
    console.error('Error seeding categories: ', error)
    process.exit(1)
  }
}

main()
