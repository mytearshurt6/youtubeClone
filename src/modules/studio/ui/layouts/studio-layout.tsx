import { SidebarProvider } from '@/components/ui/sidebar'
import { Header } from '../components/heading/header'
import { StudioSidebar } from '../studio-sidebar'

export function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="w-full">
        <Header />
        <div className="flex mt-16">
          <StudioSidebar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  )
}
