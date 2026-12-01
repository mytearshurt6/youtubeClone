'use client'

import CustomUserButton from '@/components/custom-user-button'
import { Button } from '@/components/ui/button'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { UserCircleIcon } from 'lucide-react'
import { Suspense } from 'react'

export function AuthButtons() {
  return (
    <Suspense>
      <Show when="signed-out">
        {/* only sign in without modal redirects to non-localhost page */}
        <SignInButton mode="modal">
          <Button
            variant="outline"
            className="cursor-pointer px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-500 rounded-full border-blue-500/20">
            Sign In
          </Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button
            variant="outline"
            className="cursor-pointer px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-500 rounded-full border-blue-500/20">
            <UserCircleIcon /> Sign Up
          </Button>
        </SignUpButton>
      </Show>
      <Show when="signed-in">
        <CustomUserButton />
      </Show>
    </Suspense>
  )
}
