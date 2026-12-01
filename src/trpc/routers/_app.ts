import { categoriesRouter } from '@/modules/categories/server/procedures'
import { createTRPCRouter } from '../init'

//turor, i assigned directly
export const appRouter = createTRPCRouter({
  categories: categoriesRouter,
})

// export type definition of API
export type AppRouter = typeof appRouter
