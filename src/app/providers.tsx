'use client'

import { QueryProvider } from '@/providers/query-provider'
import { WebSocketInit } from '@/hooks/use-websocket'
import type { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <WebSocketInit>{children}</WebSocketInit>
    </QueryProvider>
  )
}
