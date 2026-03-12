'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { RandomMatchHook } from '@/hooks/use-random-match'

type HeroSectionProps = {
  randomMatch: RandomMatchHook
}

export function HeroSection({ randomMatch }: HeroSectionProps) {
  const { findMatch, isSearching } = randomMatch
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const canStart = firstName.trim().length > 0 && lastName.trim().length > 0

  const handleStart = () => {
    if (!canStart) return
    findMatch(firstName.trim(), lastName.trim())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleStart()
  }

  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-xl shadow-violet-500/25">
        <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </div>

      <div>
        <h1 className="text-4xl font-bold text-white tracking-tight">RandomChat</h1>
        <p className="mt-3 text-lg text-white/60 max-w-sm">
          Meet someone new. One conversation, one chance. When it ends, it&apos;s gone forever.
        </p>
      </div>

      <div className="flex w-full max-w-xs flex-col gap-3">
        <Input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="First name"
          disabled={isSearching}
        />
        <Input
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Last name"
          disabled={isSearching}
        />
        <Button size="lg" onClick={handleStart} disabled={!canStart || isSearching}>
          Start Random Chat
        </Button>
      </div>

      <div className="flex items-center gap-6 text-xs text-white/30">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Anonymous
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          One-time
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
          Instant
        </span>
      </div>
    </div>
  )
}
