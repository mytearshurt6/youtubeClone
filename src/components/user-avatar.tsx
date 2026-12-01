import { cva, VariantProps } from 'class-variance-authority'
import { Avatar, AvatarImage } from './ui/avatar'
import { cn } from 'cn'

const avatarVariants = cva('', {
  variants: {
    size: {
      default: 'h-9 w-9',
      xs: 'h-4 w-4',
      sm: 'h-6 w-6',
      lg: 'h-10 w-10',
      xl: 'h-40 w-40',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})

interface Props extends VariantProps<typeof avatarVariants> {
  imageUrl: string
  name: string
  className?: string
  onClick?: () => void
}

export const UserAvatar = ({ imageUrl, name, className, onClick, size }: Props) => {
  return (
    <Avatar className={cn(avatarVariants({ size, className }))} onClick={onClick}>
      <AvatarImage src={imageUrl} alt={name} />
    </Avatar>
  )
}
