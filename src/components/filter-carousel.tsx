'use client'

import { useEffect, useState } from 'react'
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel'
import { Badge } from './ui/badge'
import { cn } from 'cn'

type FilterItem = { id: string; name: string }

//Finally found a usecase for generics
type Props<T extends FilterItem> = {
  items: T[]
  initialActiveId?: string
  onSelect: (value: string | null) => void
}

export function FilterCarousel<T extends FilterItem>({
  items,
  initialActiveId,
  onSelect,
}: Props<T>) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <Carousel
      className="sm:px-10"
      setApi={setApi}
      opts={{
        align: 'start',
        dragFree: true,
      }}>
      <div
        className={cn(
          'absolute top-0 bottom-0 left-10 w-12 z-10 bg-linear-to-r from-white to-transparent pointer-events-none',
          current === 1 && 'hidden',
        )}
      />
      <CarouselContent>
        <CarouselItem className="basis-auto" onClick={() => onSelect(null)}>
          <Badge
            variant={initialActiveId ? 'secondary' : 'default'}
            className="px-3 py-3.75 cursor-pointer whitespace-nowrap text-sm rounded-md font-semibold">
            All
          </Badge>
        </CarouselItem>
        {items.map((item, index) => (
          <CarouselItem key={item.id} className="basis-auto" onClick={() => onSelect(item.name)}>
            <Badge
              variant={item.name === initialActiveId ? 'default' : 'secondary'}
              className="px-3 py-3.75 cursor-pointer whitespace-nowrap text-sm rounded-sm font-semibold">
              {item.name}
            </Badge>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:inline-flex left-0" />
      <CarouselNext className="hidden sm:inline-flex right-0" />
      <div
        className={cn(
          'absolute top-0 bottom-0 right-10 w-12 z-10 bg-linear-to-l from-white to-transparent pointer-events-none',
          current === count && 'hidden',
        )}
      />
    </Carousel>
  )
}
