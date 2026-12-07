import { db } from '@/index'
import { createTRPCRouter, protectedProcedure } from '../../../trpc/init'
import { videos } from '@/db/schema'
import { and, desc, eq, lt, or } from 'drizzle-orm'
import { z } from 'zod'

export const studioRouter = createTRPCRouter({
  getVideosByUser: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100),
        cursor: z.object({ id: z.uuid(), updatedAt: z.date() }).nullish(),
      }),
    )
    .query(async (opts) => {
      const { input } = opts
      const { cursor, limit } = input
      const { id: userId } = opts.ctx.user

      const items = await db
        .select()
        .from(videos)
        .where(
          and(
            eq(videos.userId, userId),
            cursor
              ? or(
                  lt(videos.updatedAt, cursor.updatedAt),
                  and(eq(videos.updatedAt, cursor.updatedAt), lt(videos.id, cursor.id)),
                )
              : undefined,
          ),
        )
        .orderBy(desc(videos.updatedAt), desc(videos.id))
        .limit(limit + 1)

      let nextCursor: typeof cursor | undefined
      if (items.length > limit) {
        const last = items.pop()!
        nextCursor = { id: last.id, updatedAt: last.updatedAt }
      }

      return {
        items,
        nextCursor,
      }
    }),
})

export type StudioRouter = typeof studioRouter
