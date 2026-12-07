'use client'

import { DEFAULT_QUERY_LIMIT } from '@/consts'
import { useTRPC } from '@/trpc/client'
import { useSuspenseInfiniteQuery } from '@tanstack/react-query'

export function VideosSection() {
  const trpc = useTRPC()
  const videosQuery = useSuspenseInfiniteQuery(
    trpc.studio.getVideosByUser.infiniteQueryOptions(
      { limit: DEFAULT_QUERY_LIMIT },
      { getNextPageParam: (lastPage) => lastPage.nextCursor },
    ),
  )
  const videos = videosQuery.data

  return (
    <div className="max-w-[2400px] mx-auto flex flex-col gap-y-6 px-4 pt-2.5">
      {JSON.stringify(videos)}
    </div>
  )
}
