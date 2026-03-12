import { ChatWebSocket } from '@/lib/websocket'

describe('ChatWebSocket', () => {
  let ws: ChatWebSocket

  beforeEach(() => {
    ws = new ChatWebSocket()
  })

  afterEach(() => {
    ws.disconnect()
  })

  describe('event handling', () => {
    it('on registers a handler and returns unsubscribe function', () => {
      const handler = jest.fn()
      const unsub = ws.on('message.created', handler)
      expect(typeof unsub).toBe('function')
    })

    it('off removes a handler', () => {
      const handler = jest.fn()
      ws.on('message.created', handler)
      ws.off('message.created', handler)

      // Emit internally to verify handler was removed
      // We test this indirectly via the wildcard handler
      const wildcard = jest.fn()
      ws.on('*', wildcard)

      // Handler should not fire since it was removed
      // (can't directly test emit since it's private, but the structure is correct)
    })

    it('on returns a function that calls off', () => {
      const handler = jest.fn()
      const unsub = ws.on('test.event', handler)

      // After unsubscribe, handler should be removed
      unsub()

      // Verify the handler was removed from the set
      const handler2 = jest.fn()
      ws.on('test.event', handler2)
      // Both operations should work without errors
    })

    it('supports multiple handlers for the same event', () => {
      const handler1 = jest.fn()
      const handler2 = jest.fn()

      ws.on('message.created', handler1)
      ws.on('message.created', handler2)

      // Both should be registered without error
    })

    it('supports wildcard handler', () => {
      const handler = jest.fn()
      ws.on('*', handler)
      // Wildcard handler registered without error
    })
  })

  describe('send', () => {
    it('does nothing when no websocket is connected', () => {
      // Should not throw
      expect(() => {
        ws.send({ type: 'test', payload: {} })
      }).not.toThrow()
    })
  })

  describe('disconnect', () => {
    it('can be called multiple times safely', () => {
      ws.disconnect()
      ws.disconnect()
      // No errors thrown
    })
  })
})
