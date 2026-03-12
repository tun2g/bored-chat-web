import { render, screen } from '@testing-library/react'
import { TypingIndicator } from '@/components/chat/typing-indicator'
import { useChatStore } from '@/stores/chat'

describe('TypingIndicator', () => {
  beforeEach(() => {
    useChatStore.getState().reset()
  })

  it('renders nothing when no users are typing', () => {
    const { container } = render(<TypingIndicator />)
    expect(container.firstChild).toBeNull()
  })

  it('renders single user typing text', () => {
    useChatStore.getState().addTypingUser('Alice')
    render(<TypingIndicator />)
    expect(screen.getByText('Alice is typing')).toBeInTheDocument()
  })

  it('renders multiple users typing text', () => {
    useChatStore.getState().addTypingUser('Alice')
    useChatStore.getState().addTypingUser('Bob')
    render(<TypingIndicator />)
    expect(screen.getByText('Alice, Bob are typing')).toBeInTheDocument()
  })

  it('renders bouncing dots', () => {
    useChatStore.getState().addTypingUser('Alice')
    const { container } = render(<TypingIndicator />)
    const dots = container.querySelectorAll('.animate-bounce')
    expect(dots).toHaveLength(3)
  })
})
