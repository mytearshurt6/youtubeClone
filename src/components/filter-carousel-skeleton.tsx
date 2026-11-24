'use client'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel'
import { Skeleton } from './ui/skeleton'

export function FilterCarouselSkeleton() {
  return (
    <Carousel
      className="sm:px-10"
      opts={{
        align: 'start',
        dragFree: true,
      }}>
      <CarouselContent>
        {Array.from({ length: 14 }).map((_, index) => (
          <CarouselItem key={index} className="basis-auto">
            <Skeleton className="h-8 w-25 text-sm rounded-sm font-semibold" />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:inline-flex left-0" />
      <CarouselNext className="hidden sm:inline-flex right-0" />
      <div className="absolute top-0 bottom-0 right-10 w-12 z-10 bg-linear-to-l from-white to-transparent pointer-events-none" />
    </Carousel>
  )
}
