'use client'

import { Button } from '@/components/ui/button'

type SearchAnimationProps = {
  onCancel: () => void
}

export function SearchAnimation({ onCancel }: SearchAnimationProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative h-24 w-24">
        <div className="absolute inset-0 rounded-full border-4 border-violet-500/20 animate-ping" />
        <div className="absolute inset-2 rounded-full border-4 border-violet-500/30 animate-ping [animation-delay:300ms]" />
        <div className="absolute inset-4 rounded-full border-4 border-violet-500/40 animate-ping [animation-delay:600ms]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="h-10 w-10 text-violet-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>
      <div className="text-center">
        <p className="text-lg font-medium text-white">Looking for someone to chat with...</p>
        <p className="mt-1 text-sm text-white/50">This won&apos;t take long</p>
      </div>
      <Button variant="danger" size="lg" onClick={onCancel}>
        Cancel
      </Button>
    </div>
  )
}
