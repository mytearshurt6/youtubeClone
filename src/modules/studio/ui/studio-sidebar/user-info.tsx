import {
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { Skeleton } from '@/components/ui/skeleton'
import { UserAvatar } from '@/components/user-avatar'
import { useUser } from '@clerk/nextjs'
import Link from 'next/link'

export function UserInfo() {
  const { isSignedIn, user, isLoaded } = useUser()
  const { open } = useSidebar()

  if (!isLoaded) {
    return <div>Loading...</div>
  }

  //   if (!isSignedIn) {
  //     return <div>Sign in to view this page</div>
  //   }

  if (!user && !open) {
    return (
      <SidebarHeader className="flex justify-center items-center bg-transparent">
        <Skeleton className="size-6 rounded-full" />
      </SidebarHeader>
    )
  }

  //tutor add-on
  if (!user) {
    return (
      <SidebarHeader className="flex justify-center items-center bg-transparent">
        <Skeleton className="size-28 rounded-full" />
        <div className="flex flex-col justify-center items-center mt-2 gap-y-2">
          <Skeleton className="w-20 h-5 rounded-none" />
          <Skeleton className="w-25 h-4 rounded-none" />
        </div>
      </SidebarHeader>
    )
  }

  if (!open) {
    return (
      <SidebarHeader>
        <SidebarMenuItem>
          <SidebarMenuButton
            tooltip="Your Profile"
            render={
              <Link href="users/current">
                <UserAvatar imageUrl={user.imageUrl} name={user.fullName ?? 'User'} size="xs" />
                <span className="text-sm">Your Profile</span>
              </Link>
            }
          />
        </SidebarMenuItem>
      </SidebarHeader>
    )
  }

  return (
    //transparent bg wont work, gap-1->2 to fix layout shift
    <SidebarHeader className="flex justify-center items-center bg-transparent gap-y-2">
      <Link href="useres/current">
        {/* remember, it can be null, thus ?? */}
        <UserAvatar
          imageUrl={user.imageUrl}
          name={user.fullName ?? 'User'}
          className="size-28 hover:opacity-80 transition:opacity"
        />
      </Link>
      <div className="text-center mt-2">
        <h2 className="text-sm font-medium">Your Profile</h2>
        <p className="text-xs text-muted-foreground">{user.fullName ?? 'User'}</p>
      </div>
    </SidebarHeader>
  )
}
