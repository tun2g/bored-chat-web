'use client'

import { create } from 'zustand'
import type { Channel, ChannelMember, Message } from '@/types'

type ChatStatus = 'idle' | 'searching' | 'connected' | 'ended'

type ChatState = {
  status: ChatStatus
  activeChannel: Channel | null
  activeMembership: ChannelMember | null
  partnerName: string | null
  typingUsers: string[]
  messages: Message[]
  setStatus: (status: ChatStatus) => void
  setActiveChat: (channel: Channel, membership: ChannelMember, partnerName: string) => void
  addMessage: (message: Message) => void
  setMessages: (messages: Message[]) => void
  addTypingUser: (name: string) => void
  removeTypingUser: (name: string) => void
  endChat: () => void
  reset: () => void
}

export const useChatStore = create<ChatState>()((set) => ({
  status: 'idle',
  activeChannel: null,
  activeMembership: null,
  partnerName: null,
  typingUsers: [],
  messages: [],
  setStatus: (status) => set({ status }),
  setActiveChat: (channel, membership, partnerName) =>
    set({
      activeChannel: channel,
      activeMembership: membership,
      partnerName,
      status: 'connected',
      messages: [],
      typingUsers: [],
    }),
  addMessage: (message) =>
    set((state) => ({
      messages: state.messages.some((m) => m.id === message.id)
        ? state.messages
        : [...state.messages, message],
    })),
  setMessages: (messages) => set({ messages }),
  addTypingUser: (name) =>
    set((state) => ({
      typingUsers: state.typingUsers.includes(name)
        ? state.typingUsers
        : [...state.typingUsers, name],
    })),
  removeTypingUser: (name) =>
    set((state) => ({
      typingUsers: state.typingUsers.filter((u) => u !== name),
    })),
  endChat: () =>
    set({
      status: 'ended',
      typingUsers: [],
    }),
  reset: () =>
    set({
      status: 'idle',
      activeChannel: null,
      activeMembership: null,
      partnerName: null,
      typingUsers: [],
      messages: [],
    }),
}))
