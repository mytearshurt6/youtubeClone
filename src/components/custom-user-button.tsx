import { UserButton } from '@clerk/nextjs'
import { ClapperboardIcon } from 'lucide-react'

const CustomUserButton = () => {
  return (
    <UserButton>
      <UserButton.MenuItems>
        <UserButton.Link
          label="Studio"
          labelIcon={<ClapperboardIcon className="size-4" />}
          href="/studio"
        />
      </UserButton.MenuItems>
    </UserButton>
  )
}

export default CustomUserButton
