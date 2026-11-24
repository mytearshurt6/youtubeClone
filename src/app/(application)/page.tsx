import { HydrateClient, prefetch, trpc } from '@/trpc/server'
import { Feed } from '@/modules/application/ui/components/feed/feed'

// export const dynamic = 'force-dynamic' //otherwise build errors

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string }>
}) {
  const { categoryId } = await searchParams

  prefetch(trpc.categories.getCategories.queryOptions())

  return (
    <HydrateClient>
      <Feed categoryId={categoryId} />
    </HydrateClient>
  )
}
