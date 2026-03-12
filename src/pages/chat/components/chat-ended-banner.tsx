'use client'

import { Button } from '@/components/ui/button'

type ChatEndedBannerProps = {
  onNewChat: () => void
}

export function ChatEndedBanner({ onNewChat }: ChatEndedBannerProps) {
  return (
    <div className="border-t border-white/10 bg-white/5 p-6 text-center">
      <p className="text-sm text-white/60">This chat has ended</p>
      <p className="mt-1 text-xs text-white/30">You won't be able to contact this person again</p>
      <Button className="mt-4" onClick={onNewChat}>
        Find New Chat
      </Button>
    </div>
  )
}
