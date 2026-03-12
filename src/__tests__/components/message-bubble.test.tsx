import { render, screen } from '@testing-library/react'
import { MessageBubble } from '@/components/chat/message-bubble'
import type { Message } from '@/types'

const baseMessage: Message = {
  id: 'msg-1',
  channel_id: 'ch-1',
  sender: {
    id: 'sender-1',
    user_id: 'user-1',
    external_user_id: 'ext-1',
    user_name: 'John',
    user_avatar: '',
    role: 'member',
    nickname: '',
  },
  type: 'text',
  content: 'Hello there!',
  mentioned_user_ids: [],
  parent_message_id: null,
  thread_info: null,
  attachments: [],
  reactions: [],
  is_edited: false,
  is_deleted: false,
  delivery_status: 'sent',
  created_at: '2024-06-15T10:30:00Z',
  updated_at: '2024-06-15T10:30:00Z',
}

describe('MessageBubble', () => {
  it('renders message content', () => {
    render(<MessageBubble message={baseMessage} isOwn={false} />)
    expect(screen.getByText('Hello there!')).toBeInTheDocument()
  })

  it('displays formatted time', () => {
    render(<MessageBubble message={baseMessage} isOwn={false} />)
    // The time text should exist (format depends on locale)
    const timeEl = screen.getByText('Hello there!').closest('div')?.querySelector('p:last-child')
    expect(timeEl).toBeInTheDocument()
    expect(timeEl?.textContent).toBeTruthy()
  })

  it('applies own message styles when isOwn is true', () => {
    render(<MessageBubble message={baseMessage} isOwn={true} />)
    const wrapper = screen.getByText('Hello there!').closest('.flex')
    expect(wrapper?.className).toContain('justify-end')
  })

  it('applies other message styles when isOwn is false', () => {
    render(<MessageBubble message={baseMessage} isOwn={false} />)
    const wrapper = screen.getByText('Hello there!').closest('.flex')
    expect(wrapper?.className).toContain('justify-start')
  })

  it('applies violet bg for own messages', () => {
    render(<MessageBubble message={baseMessage} isOwn={true} />)
    const bubble = screen.getByText('Hello there!').closest('div[class*="rounded-2xl"]')
    expect(bubble?.className).toContain('bg-violet-600')
  })

  it('applies white/10 bg for other messages', () => {
    render(<MessageBubble message={baseMessage} isOwn={false} />)
    const bubble = screen.getByText('Hello there!').closest('div[class*="rounded-2xl"]')
    expect(bubble?.className).toContain('bg-white/10')
  })

  it('preserves whitespace in content', () => {
    const msg = { ...baseMessage, content: 'Line 1\nLine 2' }
    render(<MessageBubble message={msg} isOwn={false} />)
    const content = screen.getByText((_, el) => el?.textContent === 'Line 1\nLine 2')
    expect(content.className).toContain('whitespace-pre-wrap')
  })
})
