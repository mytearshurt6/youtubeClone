import { CategoriesCarousel } from '@/modules/categories/ui/components/categories-carousel'

type Props = {
  categoryId?: string
}

export function Feed({ categoryId }: Props) {
  return (
    <div className="max-w-[2400px] mx-auto flex flex-col gap-y-6 px-4 pt-2.5">
      <CategoriesCarousel categoryId={categoryId} />
    </div>
  )
}
