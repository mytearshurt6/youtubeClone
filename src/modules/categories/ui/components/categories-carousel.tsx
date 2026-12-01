'use client'

import { useTRPC } from '@/trpc/client'
import { useSuspenseQuery } from '@tanstack/react-query'
import { ErrorBoundary } from 'react-error-boundary'
import { Suspense } from 'react'
import { FilterCarousel } from '@/components/filter-carousel'
import { FilterCarouselSkeleton } from '@/components/filter-carousel-skeleton'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type Props = {
  categoryId?: string
}

export function CategoriesCarousel({ categoryId }: Props) {
  return (
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
      <Suspense fallback={<FilterCarouselSkeleton />}>
        <CategoriesCarouselIncomplete categoryId={categoryId} />
      </Suspense>
    </ErrorBoundary>
  )
} //an approach i used from the tutorial, to not forget boundaris when using suspence query

function CategoriesCarouselIncomplete({ categoryId }: Props) {
  const trpc = useTRPC()
  const categoriesQuery = useSuspenseQuery(trpc.categories.getCategories.queryOptions())
  const categories = categoriesQuery.data

  const searchParams = useSearchParams()
  const pathname = usePathname()
  const { replace } = useRouter()

  function onSelect(value: string | null) {
    const params = new URLSearchParams(searchParams)

    if (value) {
      params.set('categoryId', value)
    } else {
      params.delete('categoryId')
    }

    replace(`${pathname}?${params.toString()}`)
  }

  return <FilterCarousel items={categories} initialActiveId={categoryId} onSelect={onSelect} />
}
