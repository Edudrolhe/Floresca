'use client'

import { signOut } from 'next-auth/react'
import { Button } from './ui/button'
import { LogOutIcon } from 'lucide-react'

export default function SignOutButton() {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="shrink-0"
      onClick={() => signOut({ redirectTo: '/' })}
    >
      <LogOutIcon className="size-5 text-purple-700" />
    </Button>
  )
}
