# Bored Chat

Anonymous random chat app built with Next.js. Get matched with a stranger and start chatting — one conversation, one chance.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query + react-query-kit
- **HTTP Client**: Axios
- **Real-time**: WebSocket
- **Testing**: Jest + Testing Library

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── chat/page.tsx       # Chat page
│   └── api/match/          # Server-side matchmaking routes
├── constants/              # App constants (routes, API routes, query keys)
├── services/               # Pure API call functions (axios)
├── hooks/
│   ├── apis/               # React Query hooks wrapping services (react-query-kit)
│   ├── use-random-match.ts # Matching flow hook
│   └── use-websocket.tsx   # WebSocket connection hook
├── components/
│   ├── ui/                 # Reusable UI components (Button, Input, Avatar)
│   └── chat/               # Chat components (MessageBubble, MessageInput, TypingIndicator)
├── pages/                  # Page containers & content (Container/Content pattern)
│   ├── home/
│   └── chat/
├── stores/                 # Zustand stores (auth, chat)
├── lib/                    # Utilities (axios instance, websocket client)
├── providers/              # React context providers
└── types/                  # TypeScript type definitions
```

## Conventions

### API Routes

All backend API calls go through the `/api/v1` prefix. The Next.js config proxies these to the backend server:

- REST: `/api/v1/*` → backend
- WebSocket: `/ws` → backend

### Services

Pure API call functions live in `src/services/`. They only handle HTTP requests via axios — no React hooks:

```ts
// src/services/chat.ts
export const sendMessage = async (variables) => { ... }
export const leaveChannel = async (channelId) => { ... }
```

### Hooks

`src/hooks/apis/` — React Query hooks that wrap services using `react-query-kit`:

```ts
// src/hooks/apis/chat.ts
export const useSendMessage = createMutation({ mutationFn: sendMessage })
```

`src/hooks/` — Feature hooks that compose services, stores, and side effects:

- `useRandomMatch` — handles the full matching flow (create user → poll for match → fetch channel)
- `useWebSocket` — manages WebSocket connection and dispatches events to the chat store

### Page Pattern

Pages follow a **Container/Content** split:

- `container.tsx` — business logic, state, routing
- `content.tsx` — pure presentation

## Setup

```bash
pnpm install
```

### Environment Variables

```env
NEXT_PUBLIC_API_KEY=       # API authentication key
NEXT_PUBLIC_WS_URL=        # WebSocket URL (default: localhost:8000)
BACKEND_URL=               # Backend API base URL
```

### Development

```bash
pnpm dev          # Start dev server on port 4000
```

### Testing

```bash
pnpm test              # Run tests
pnpm test:watch        # Run tests in watch mode
pnpm test:coverage     # Run tests with coverage
```

### Linting & Formatting

```bash
pnpm lint         # ESLint
pnpm lint:fix     # ESLint with auto-fix
pnpm format       # Prettier
```
