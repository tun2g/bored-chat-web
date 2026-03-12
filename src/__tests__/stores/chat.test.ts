import { useChatStore } from '@/stores/chat'
import type { Channel, ChannelMember, Message } from '@/types'

const mockChannel: Channel = {
  id: 'ch-1',
  name: 'test-channel',
  description: '',
  type: 'direct',
  avatar: '',
  member_count: 2,
  message_count: 0,
  last_message_at: '',
  is_frozen: false,
  category: '',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
}

const mockMembership: ChannelMember = {
  id: 'mem-1',
  user_id: 'user-1',
  external_user_id: 'ext-1',
  role: 'member',
  nickname: '',
  unread_count: 0,
  last_read_message_id: '',
  push_enabled: true,
  visibility: 'visible',
  joined_at: '2024-01-01T00:00:00Z',
  user_name: 'John Doe',
  user_avatar: '',
}

const createMessage = (id: string, content: string): Message => ({
  id,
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
  content,
  mentioned_user_ids: [],
  parent_message_id: null,
  thread_info: null,
  attachments: [],
  reactions: [],
  is_edited: false,
  is_deleted: false,
  delivery_status: 'sent',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
})

describe('useChatStore', () => {
  beforeEach(() => {
    useChatStore.getState().reset()
  })

  it('starts with default state', () => {
    const state = useChatStore.getState()
    expect(state.status).toBe('idle')
    expect(state.activeChannel).toBeNull()
    expect(state.activeMembership).toBeNull()
    expect(state.partnerName).toBeNull()
    expect(state.typingUsers).toEqual([])
    expect(state.messages).toEqual([])
  })

  it('setStatus updates status', () => {
    useChatStore.getState().setStatus('searching')
    expect(useChatStore.getState().status).toBe('searching')
  })

  it('setActiveChat sets channel, membership, partner and resets messages', () => {
    useChatStore.getState().addMessage(createMessage('old', 'old msg'))
    useChatStore.getState().setActiveChat(mockChannel, mockMembership, 'Jane')

    const state = useChatStore.getState()
    expect(state.activeChannel).toEqual(mockChannel)
    expect(state.activeMembership).toEqual(mockMembership)
    expect(state.partnerName).toBe('Jane')
    expect(state.status).toBe('connected')
    expect(state.messages).toEqual([])
    expect(state.typingUsers).toEqual([])
  })

  it('addMessage appends a new message', () => {
    const msg = createMessage('msg-1', 'Hello')
    useChatStore.getState().addMessage(msg)
    expect(useChatStore.getState().messages).toEqual([msg])
  })

  it('addMessage deduplicates by id', () => {
    const msg = createMessage('msg-1', 'Hello')
    useChatStore.getState().addMessage(msg)
    useChatStore.getState().addMessage(msg)
    expect(useChatStore.getState().messages).toHaveLength(1)
  })

  it('setMessages replaces all messages', () => {
    useChatStore.getState().addMessage(createMessage('msg-1', 'old'))
    const newMessages = [createMessage('msg-2', 'new')]
    useChatStore.getState().setMessages(newMessages)
    expect(useChatStore.getState().messages).toEqual(newMessages)
  })

  it('addTypingUser adds unique user', () => {
    useChatStore.getState().addTypingUser('Alice')
    useChatStore.getState().addTypingUser('Alice')
    expect(useChatStore.getState().typingUsers).toEqual(['Alice'])
  })

  it('addTypingUser adds multiple users', () => {
    useChatStore.getState().addTypingUser('Alice')
    useChatStore.getState().addTypingUser('Bob')
    expect(useChatStore.getState().typingUsers).toEqual(['Alice', 'Bob'])
  })

  it('removeTypingUser removes a user', () => {
    useChatStore.getState().addTypingUser('Alice')
    useChatStore.getState().addTypingUser('Bob')
    useChatStore.getState().removeTypingUser('Alice')
    expect(useChatStore.getState().typingUsers).toEqual(['Bob'])
  })

  it('endChat sets status to ended and clears typing', () => {
    useChatStore.getState().setActiveChat(mockChannel, mockMembership, 'Jane')
    useChatStore.getState().addTypingUser('Jane')
    useChatStore.getState().endChat()

    const state = useChatStore.getState()
    expect(state.status).toBe('ended')
    expect(state.typingUsers).toEqual([])
    expect(state.activeChannel).toEqual(mockChannel) // channel preserved
  })

  it('reset clears everything', () => {
    useChatStore.getState().setActiveChat(mockChannel, mockMembership, 'Jane')
    useChatStore.getState().addMessage(createMessage('msg-1', 'Hi'))
    useChatStore.getState().reset()

    const state = useChatStore.getState()
    expect(state.status).toBe('idle')
    expect(state.activeChannel).toBeNull()
    expect(state.partnerName).toBeNull()
    expect(state.messages).toEqual([])
  })
})
