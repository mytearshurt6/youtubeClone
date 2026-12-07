'use client'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { LogOutIcon, VideoIcon } from 'lucide-react'
import Link from 'next/link'
import { UserInfo } from './user-info'
import { usePathname } from 'next/navigation'
import { Separator } from '@/components/ui/separator'

export function StudioSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="mt-16" collapsible="icon">
      <UserInfo />
      <SidebarContent className="bg-background">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip="Content"
                  isActive={pathname === '/studio' || pathname.startsWith('/studio/')}
                  onClick={() => {}}
                  render={
                    <Link href="/studio" className="flex items-center gap-4">
                      <VideoIcon size={20} />
                      <span className="text-sm">Content</span>
                    </Link>
                  }
                />
              </SidebarMenuItem>
              {/* tutor guy didn't need no my-1 */}
              <Separator className="my-1" />
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip="Exit Studio"
                  onClick={() => {}}
                  render={
                    <Link href="/" className="flex items-center gap-4">
                      <LogOutIcon size={20} />
                      <span className="text-sm">Exit Studio</span>
                    </Link>
                  }
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
