'use client'

import { useChatStore } from '@/stores/chat'
import { HeroSection } from './components/hero-section'
import { SearchAnimation } from './components/search-animation'
import type { RandomMatchHook } from '@/hooks/use-random-match'

type HomeContentProps = {
  randomMatch: RandomMatchHook
}

export function HomeContent({ randomMatch }: HomeContentProps) {
  const status = useChatStore((s) => s.status)

  return (
    <div className="flex flex-1 items-center justify-center p-6">
      {status === 'searching' ? (
        <SearchAnimation onCancel={randomMatch.cancelSearch} />
      ) : (
        <HeroSection randomMatch={randomMatch} />
      )}
    </div>
  )
}
