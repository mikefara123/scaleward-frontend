# AI Chat Components

This directory contains all the components for the AI chat system.

## Message Components

The message system is now modularized into reusable components for better maintainability and flexibility.

### Core Message Components

#### `ChatAiMessage`

The base wrapper component for all messages. Handles layout and positioning.

**Props:**

- `role`: `"user" | "assistant"` - Determines message alignment and avatar display
- `children`: `ReactNode` - The message content
- `className?`: `string` - Optional additional classes
- `showAvatar?`: `boolean` - Whether to show avatar (default: true)

**Usage:**

```tsx
<ChatAiMessage role="user">
  <ChatAiUserMessage content="Hello!" />
</ChatAiMessage>
```

#### `ChatAiUserMessage`

Displays user messages with appropriate styling.

**Props:**

- `content`: `string` - The message text
- `className?`: `string` - Optional additional classes

**Usage:**

```tsx
<ChatAiUserMessage content="Show me my tasks" />
```

#### `ChatAiAssistantMessage`

Displays assistant messages with streaming support.

**Props:**

- `content`: `string` - The message text
- `isStreaming?`: `boolean` - Whether message is currently streaming (default: false)
- `className?`: `string` - Optional additional classes

**Usage:**

```tsx
<ChatAiAssistantMessage content="Here are your tasks..." isStreaming={true} />
```

#### `ChatAiWelcomeMessage`

Displays the welcome message when the chat is empty.

**Props:**

- `title?`: `string` - Welcome title (default: "👋 Hello! I'm your AI assistant.")
- `description?`: `string` - Welcome description
- `prompts?`: `WelcomePrompt[]` - Array of suggested prompts

**Usage:**

```tsx
<ChatAiWelcomeMessage
  prompts={[{ text: "Create a new request" }, { text: "Show my tasks" }]}
/>
```

### Composite Components

#### `ChatAiMessageList`

Renders a list of chat messages, automatically handling user vs assistant messages.

**Props:**

- `messages`: `ChatMessage[]` - Array of chat messages to display
- `streamingMessageId`: `string | null` - ID of the currently streaming message

**Usage:**

```tsx
<ChatAiMessageList
  messages={messages}
  streamingMessageId={streamingMessageId}
/>
```

#### `ChatAiEmptyState`

Handles the empty state of the chat (loading or welcome message).

**Props:**

- `isInitialLoad`: `boolean` - Whether the chat is loading initially

**Usage:**

```tsx
<ChatAiEmptyState isInitialLoad={isInitialLoad} />
```

### Container Component

#### `ChatAiContainer`

The main container that orchestrates all chat components.

**Features:**

- Connection status display
- Message list rendering
- Processing status indicators
- Message input
- Auto-scroll to latest message

**Usage:**

```tsx
<ChatAiContainer />
```

### Supporting Components

#### `ChatAiConnectionStatus`

Displays the WebSocket connection status banner.

#### `ChatAiProcessingStatus`

Shows real-time processing events (thinking, function calls, etc.).

#### `ChatAiPromptInput`

The input field for sending messages to the AI.

#### `ChatAiStreamedMessage`

Handles streaming message display with syntax highlighting for code blocks.

#### `ChatAiTrigger`

Button/trigger to open the chat interface.

## Component Architecture

```
ChatAiContainer
├── ChatAiConnectionStatus
├── ChatContainer (from @components/ui/prompt-kit)
│   ├── ChatAiEmptyState
│   │   ├── Loader (if loading)
│   │   └── ChatAiWelcomeMessage (if empty)
│   └── ChatAiMessageList
│       └── ChatAiMessage (for each message)
│           ├── ChatAiUserMessage (user)
│           └── ChatAiAssistantMessage (assistant)
│               └── ChatAiStreamedMessage
├── ChatAiProcessingStatus
└── ChatAiPromptInput
```

## Type Definitions

All types are defined in `../types.ts`:

- `ChatMessage` - Main message data structure
- `ProcessingEvent` - Processing status events
- `ConnectionStatus` - WebSocket connection states
- `WebSocketMessage` - All possible WebSocket message types

## Best Practices

1. **Use Composite Components**: Prefer using `ChatAiMessageList` and `ChatAiEmptyState` for typical use cases
2. **Custom Styling**: Pass `className` prop to override or extend component styles
3. **Type Safety**: All components have proper TypeScript types
4. **Accessibility**: Components use proper ARIA attributes via Prompt Kit base components
5. **Performance**: Components are optimized with proper React patterns (memoization where needed)

## Customization Examples

### Custom Welcome Message

```tsx
<ChatAiWelcomeMessage
  title="🚀 Welcome to AI Assistant"
  description="I can help you manage your projects and tasks efficiently."
  prompts={[
    { text: "What's my project status?" },
    { text: "Create a new task" },
    { text: "Show analytics" },
  ]}
/>
```

### Custom Message Styling

```tsx
<ChatAiUserMessage
  content="Custom message"
  className="bg-blue-600 text-white"
/>
```

### Conditional Avatar Display

```tsx
<ChatAiMessage role="assistant" showAvatar={false}>
  <ChatAiAssistantMessage content="No avatar shown" />
</ChatAiMessage>
```

## Future Enhancements

Potential improvements for the message components:

- [ ] Message reactions (like, copy, etc.)
- [ ] Message editing for user messages
- [ ] Message threading/replies
- [ ] Rich media support (images, files)
- [ ] Code block actions (copy, run)
- [ ] Voice message support
- [ ] Message search/filtering
