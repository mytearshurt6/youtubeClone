import { db } from '@/index'
import { baseProcedure, createTRPCRouter } from '../../../trpc/init'
import { categories } from '@/db/schema'

export const categoriesRouter = createTRPCRouter({
  getCategories: baseProcedure.query(async () => {
    const categoriesFromDb = await db.select().from(categories)

    return categoriesFromDb
  }),
})

export type CategoriesRouter = typeof categoriesRouter
