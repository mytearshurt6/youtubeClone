import { defineRelations } from 'drizzle-orm'
import { index, pgTable, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    clerkId: text('clerk_id').unique().notNull(),
    name: text('name').notNull(),
    imageUrl: text('image_url').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),

    // age: integer().notNull(),
    // email: varchar({ length: 255 }).notNull().unique(),
  },
  (t) => [uniqueIndex('clerk_id_idx').on(t.clerkId)],
)

export const categories = pgTable(
  'categories',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull().unique(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (t) => [uniqueIndex('name_idx').on(t.name)],
)

export const videos = pgTable(
  'videos',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    title: text('title').notNull(),
    description: text('description'),
    userId: uuid('user_id')
      .references(() => users.id, {
        onDelete: 'cascade',
      })
      .notNull(),
    categoryId: uuid('category_id').references(() => categories.id, {
      onDelete: 'set null',
    }),

    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
  },
  (t) => [index('title_idx').on(t.title)],
)

//the docs say i need this for databases that don't support foreign keys
export const videoRelations = defineRelations({ users, categories, videos }, (r) => ({
  videos: {
    user: r.one.users({
      from: r.videos.userId,
      to: r.users.id,
    }),
    category: r.one.categories({
      from: r.videos.categoryId,
      to: r.categories.id,
    }),
  },
  users: {
    videos: r.many.videos(),
  },
  categories: {
    videos: r.many.videos(),
  },
}))
