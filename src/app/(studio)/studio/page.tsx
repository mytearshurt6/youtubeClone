import { DEFAULT_QUERY_LIMIT } from '@/consts'
import { Feed } from '@/modules/studio/ui/feed/feed'
import { HydrateClient, prefetch, trpc } from '@/trpc/server'
import { auth } from '@clerk/nextjs/server'

export default async function Page() {
  await auth.protect()

  prefetch(
    trpc.studio.getVideosByUser.infiniteQueryOptions(
      { limit: DEFAULT_QUERY_LIMIT },
      { getNextPageParam: (lastPage) => lastPage.nextCursor },
    ),
  )

  return (
    <HydrateClient>
      <Feed />
    </HydrateClient>
  )
}
