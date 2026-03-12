'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useChatStore } from '@/stores/chat'
import { useRandomMatch } from '@/hooks/use-random-match'
import { HomeContent } from './content'

export function HomeContainer() {
  const status = useChatStore((s) => s.status)
  const router = useRouter()
  const randomMatch = useRandomMatch()

  useEffect(() => {
    if (status === 'connected') {
      router.push('/chat')
    }
  }, [status, router])

  return <HomeContent randomMatch={randomMatch} />
}
