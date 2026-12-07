import { StudioLayout } from '@/modules/studio/ui/layouts/studio-layout'
import { auth } from '@clerk/nextjs/server'

export const instant = false

export default async function Layout({ children }: { children: React.ReactNode }) {
  await auth.protect()

  return <StudioLayout>{children}</StudioLayout>
}
