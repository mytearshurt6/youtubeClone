'use client'

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { useAuth, useClerk } from '@clerk/nextjs'
import { FlameIcon, HomeIcon, PlaySquareIcon } from 'lucide-react'
import Link from 'next/link'

const items = [
  { title: 'Home', url: '/', icon: HomeIcon },
  { title: 'Subscriptions', url: '/feed/subscriptions', icon: PlaySquareIcon, auth: true },
  { title: 'Trending', url: '/feed/trending', icon: FlameIcon },
]

export function MainSection() {
  const clerk = useClerk()
  const { isLoaded, isSignedIn } = useAuth()

  if (!isLoaded) return <h1>Loading...</h1>

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                isActive={false}
                onClick={(e) => {
                  if (!isSignedIn && item.auth) {
                    e.preventDefault()
                    return clerk.openSignIn()
                  }
                }}
                render={
                  <Link href={item.url} className="flex items-center gap-4">
                    <item.icon size={16} />
                    <span className="text-sm">{item.title}</span>
                  </Link>
                }
              />
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
