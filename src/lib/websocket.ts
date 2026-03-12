import type { WSEvent } from '@/types'

type EventHandler = (event: WSEvent) => void

export class ChatWebSocket {
  private ws: WebSocket | null = null
  private handlers = new Map<string, Set<EventHandler>>()
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectTimeout: ReturnType<typeof setTimeout> | null = null
  private token: string | null = null

  connect(token: string) {
    this.token = token
    this.disconnect()
    this.reconnectAttempts = 0

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const wsBase = process.env.NEXT_PUBLIC_WS_URL || `${protocol}//${window.location.hostname}:8000`
    this.ws = new WebSocket(`${wsBase}/ws?token=${token}`)

    this.ws.onopen = () => {
      this.reconnectAttempts = 0
    }

    this.ws.onmessage = (event) => {
      try {
        const data: WSEvent = JSON.parse(event.data)
        this.emit(data.type, data)
      } catch {
        // ignore parse errors
      }
    }

    this.ws.onclose = () => {
      this.tryReconnect()
    }

    this.ws.onerror = () => {
      this.ws?.close()
    }
  }

  disconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout)
      this.reconnectTimeout = null
    }
    this.reconnectAttempts = this.maxReconnectAttempts
    this.ws?.close()
    this.ws = null
  }

  on(event: string, handler: EventHandler) {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set())
    }
    this.handlers.get(event)!.add(handler)
    return () => this.off(event, handler)
  }

  off(event: string, handler: EventHandler) {
    this.handlers.get(event)?.delete(handler)
  }

  private emit(event: string, data: WSEvent) {
    this.handlers.get(event)?.forEach((handler) => handler(data))
    this.handlers.get('*')?.forEach((handler) => handler(data))
  }

  private tryReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts || !this.token) return

    this.reconnectAttempts++
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000)

    this.reconnectTimeout = setTimeout(() => {
      if (this.token) this.connect(this.token)
    }, delay)
  }

  send(data: Record<string, unknown>) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data))
    }
  }
}

export const chatWs = new ChatWebSocket()
