'use client'

import { Avatar } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useChatStore } from '@/stores/chat'

type ChatHeaderProps = {
  onEndChat: () => void
  isEnding: boolean
}

export function ChatHeader({ onEndChat, isEnding }: ChatHeaderProps) {
  const partnerName = useChatStore((s) => s.partnerName)
  const status = useChatStore((s) => s.status)

  return (
    <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <Avatar name={partnerName || 'Stranger'} size="sm" />
        <div>
          <p className="text-sm font-medium text-white">{partnerName || 'Stranger'}</p>
          <p className="text-xs text-white/40">
            {status === 'connected' ? (
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Online
              </span>
            ) : (
              'Disconnected'
            )}
          </p>
        </div>
      </div>

      {status === 'connected' && (
        <Button variant="danger" size="sm" onClick={onEndChat} loading={isEnding}>
          End Chat
        </Button>
      )}
    </div>
  )
}
