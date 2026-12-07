import { db } from '@/index'
import { createTRPCRouter, protectedProcedure } from '../../../trpc/init'
import { videos } from '@/db/schema'
import { z } from 'zod'

export const videosRouter = createTRPCRouter({
  createVideo: protectedProcedure.mutation(async (opts) => {
    const { id: userId } = opts.ctx.user

    const [video] = await db.insert(videos).values({ userId, title: 'Not set yet' }).returning()

    return video
  }),
})

export type VideosRouter = typeof videosRouter
