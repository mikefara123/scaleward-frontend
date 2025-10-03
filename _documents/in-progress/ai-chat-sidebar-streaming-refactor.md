# AI Chat Sidebar - Streaming WebSocket Refactor

## Overview

Refactor the existing AI chat sidebar (`app/ai-chat`) to implement comprehensive WebSocket streaming functionality following the **StreamChat Assistant Chat Guide** architecture. This upgrade transforms the current basic WebSocket implementation into a production-ready streaming chat system.

**Current State**: Basic WebSocket communication with:

- Simple message send/receive functionality
- Basic history loading with pagination
- Minimal thinking indicator
- Basic connection handling via `react-use-websocket`

**Target State**: Full streaming assistant capabilities:

- Progressive text streaming with chunk-by-chunk updates
- Real-time processing status events (thinking, function calling, streaming)
- Request ID tracking for message deduplication
- Exponential backoff reconnection strategy
- Comprehensive error handling with WebSocket close codes
- Token refresh logic for long-lived sessions
- Performance optimizations for long conversations

**Why**: Users currently experience black-box delays without feedback. This refactor provides full transparency through real-time streaming and status updates, creating a modern ChatGPT-like experience in the sidebar.

---

## Configuration

### Environment Variables

**IMPORTANT**: Add the following to your `.env.local` file:

```bash
# AI Chat Configuration
NEXT_PUBLIC_AI_ASSISTANT_AGENT_ID=6

# WebSocket Configuration
NEXT_PUBLIC_SOCKET_BASEURL=wss://ezpz-be-dev.webcentriq.services/ws
```

**Agent ID**: The AI assistant uses agent_id `6`. This is stored in environment variables to allow easy configuration across environments (development, staging, production).

**Usage in code**:

```typescript
const agentId = Number(process.env.NEXT_PUBLIC_AI_ASSISTANT_AGENT_ID) || 6;
```

---

## Requirements

### Functional Requirements

1. **Streaming Response Handling**

   - Display AI responses progressively as text chunks arrive
   - Show streaming cursor indicator during generation
   - Support accumulated text updates with smooth rendering
   - Handle streaming completion and replace with final message

2. **Processing Status Events**

   - Display "thinking" indicator with animated dots
   - Show assistant processing status with function count
   - Display function calling status (started/completed)
   - Show function execution progress and results
   - Clear status indicators when complete

3. **Enhanced Message Management**

   - Support multiple message types (user, assistant, streaming)
   - Handle message metadata (tokens, model, processing_time)
   - Deduplicate messages by unique identifiers
   - Request ID tracking to ignore old request messages
   - Timestamp-based sorting

4. **Connection Management**

   - Automatic connection on sidebar open
   - Reconnection with exponential backoff (1s, 2s, 4s, 8s, 16s, max 30s)
   - Maximum 5 reconnection attempts
   - Connection states (connecting, connected, disconnected, error)
   - Ping/pong health monitoring (30-second intervals)

5. **Error Handling**

   - WebSocket close codes: 4000 (Bad Request), 4001 (Unauthorized), 4003 (Forbidden), 1006 (Abnormal)
   - User-friendly error messages with recovery actions
   - Retry logic for transient failures only
   - No infinite reconnection loops

6. **Session Management**
   - Persistent conversation threads
   - Load chat history on connection
   - Clear history on thread reset
   - Profile-based session ID generation

### Technical Requirements

- Use `react-use-websocket` library (already in project)
- Proper TypeScript types for all message formats
- React best practices (useCallback, useMemo, cleanup)
- Responsive UI during streaming (no lag)
- Compatible with existing `useRightSidebar` hook
- Memory management: limit message history

---

## Technical Approach

### Architecture Decisions

**Single Hook Approach**:

- Refactor `use-chat-ai-logic.ts` as single source of truth
- All WebSocket logic, streaming, and connection management in one hook
- Use internal helper functions for separation of concerns
- Split into multiple hooks only if exceeds 500 lines

### Message Type System (StreamChat Guide)

**Incoming Messages (Server → Client)**:

- `connection_established` - Connection confirmation with session_id
- `request_started` - Processing initiated with request_id
- `user_message` - User message confirmation echo
- `thinking` - Thinking indicator with animated dots
- `assistant_processing` - Processing status (started/completed)
- `function_call` - Function execution updates
- `assistant_streaming` - Streaming initialization
- `assistant_streaming_chunk` - Text chunks with accumulated_text
- `assistant_message` - Final message with metadata
- `error` - Error events
- `pong` - Ping response
- `history` - Historical messages

**Outgoing Messages (Client → Server)**:

- `chat_message` - Send message (message, agent_id, project_id?, temperature?, max_tokens?)
- `ping` - Connection health check
- `reset_thread` - Clear conversation thread
- `history` - Request historical messages

### State Management Pattern

**State Variables**:

```typescript
messages: ChatMessage[]
processingEvents: ProcessingEvent[]
connectionStatus: ConnectionStatus
isThinking: boolean
isProcessing: boolean
currentRequestId: string | null
isHistoryEnd: boolean
isInitialLoad: boolean
```

**Refs (non-reactive)**:

```typescript
reconnectTimeoutRef: Timeout;
reconnectAttemptsRef: number;
pingIntervalRef: Interval;
```

### Component Architecture

**Keep Existing** (Minimal Changes):

- `ChatAiTrigger` - Sidebar trigger (optional: add status badge)
- `ChatAiContainer` - Main container (add processing status, streaming display)
- `ChatAiPromptInput` - Input (disable during streaming)

**New Components**:

- `ChatAiProcessingStatus` - Display processing events

### WebSocket Configuration

```typescript
// WebSocket URL Format:
// wss://ezpz-be-dev.webcentriq.services/ws/ai/chat/playground_{userId}_{agentId}_{projectId}/?bearer={token}
//
// Where:
// - userId: User's numeric ID (not UUID)
// - agentId: AI Agent ID (6)
// - projectId: Project UUID or "project_not_indicated" if no project
//
// Example: wss://ezpz-be-dev.webcentriq.services/ws/ai/chat/playground_123_6_project_not_indicated/?bearer={token}

// Reconnection
MAX_ATTEMPTS: 5
BASE_DELAY: 1000ms
MAX_DELAY: 30000ms
BACKOFF_MULTIPLIER: 2

// Performance
MAX_MESSAGE_HISTORY: 100
CLEANUP_THRESHOLD: 50
PING_INTERVAL: 30000ms
HISTORY_PAGE_SIZE: 50
```

---

## Implementation Plan

### Phase 1: Type System and Constants (30-45 min)

#### Task 1.1: Update `app/ai-chat/types.ts`

Add comprehensive WebSocket message types following StreamChat Guide:

```typescript
// ============================================
// WEBSOCKET MESSAGE TYPES (Server → Client)
// ============================================

export type WebSocketMessage =
  | ConnectionEstablishedMessage
  | RequestStartedMessage
  | UserMessage
  | ThinkingMessage
  | AssistantProcessingMessage
  | FunctionCallMessage
  | AssistantStreamingMessage
  | AssistantStreamingChunkMessage
  | AssistantMessage
  | ErrorMessage
  | PongMessage
  | HistoryMessage;

export type ConnectionEstablishedMessage = {
  type: "connection_established";
  session_id: string;
  user_id: number;
  timestamp: string;
};

export type RequestStartedMessage = {
  type: "request_started";
  request_id: string;
  agent_id: number;
  timestamp: string;
};

export type UserMessage = {
  type: "user_message";
  message: string;
  timestamp: string;
  user_info: {
    id: number;
    username: string;
    email: string;
  };
};

export type ThinkingMessage = {
  type: "thinking";
  dots: string;
  timestamp: string;
};

export type AssistantProcessingMessage = {
  type: "assistant_processing";
  status: "started" | "completed";
  message: string;
  run_id: string;
  function_count?: number;
  timestamp: string;
};

export type FunctionCallMessage = {
  type: "function_call";
  status: "started" | "completed";
  function_name: string;
  function_args?: Record<string, any>;
  progress?: string;
  execution_time?: number;
  result_summary?: string;
  timestamp: string;
};

export type AssistantStreamingMessage = {
  type: "assistant_streaming";
  status: "started";
  message: string;
  timestamp: string;
};

export type AssistantStreamingChunkMessage = {
  type: "assistant_streaming_chunk";
  chunk: string;
  accumulated_text: string;
  is_complete: boolean;
  timestamp: string;
};

export type AssistantMessage = {
  type: "assistant_message";
  message: string;
  timestamp: string;
  metadata?: {
    tokens_used?: number;
    model?: string;
    processing_time?: number;
    is_final?: boolean;
    streaming_complete?: boolean;
  };
};

export type ErrorMessage = {
  type: "error";
  message: string;
  timestamp: string;
};

export type PongMessage = {
  type: "pong";
  timestamp: string;
};

export type HistoryMessage = {
  type: "history";
  messages: ChatMessage[];
  is_history_end: boolean;
  page: number;
  page_size: number;
};

// ============================================
// OUTGOING MESSAGE TYPES (Client → Server)
// ============================================

export type OutgoingChatMessage = {
  type: "chat_message";
  message: string;
  agent_id: number;
  project_id?: number;
  temperature?: number;
  max_tokens?: number;
};

export type OutgoingPingMessage = {
  type: "ping";
};

export type OutgoingResetThreadMessage = {
  type: "reset_thread";
  agent_id: number;
};

export type OutgoingHistoryMessage = {
  type: "history";
  page?: number;
  page_size?: number;
};

// ============================================
// UI DATA TYPES
// ============================================

export type ChatMessage = {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: string;
  metadata?: {
    is_streaming?: boolean;
    is_final?: boolean;
    tokens_used?: number;
    model?: string;
    processing_time?: number;
  };
  user_info?: {
    id: number;
    username: string;
    email: string;
  };
};

export type ProcessingEvent = {
  id: string;
  type: "thinking" | "assistant_processing" | "function_call";
  status?: "started" | "completed" | "streaming";
  message: string;
  function_name?: string;
  progress?: string;
  execution_time?: number;
  timestamp: string;
};

export type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

export type UseChatAiLogicReturn = {
  messages: ChatMessage[];
  processingEvents: ProcessingEvent[];
  sendMessage: (message: string) => boolean;
  isHistoryEnd: boolean;
  isThinking: boolean;
  isProcessing: boolean;
  isReady: boolean;
  isInitialLoad: boolean;
  connectionStatus: ConnectionStatus;
  isConnected: boolean;
  clearMessages: () => void;
  resetThread: () => void;
};
```

#### Task 1.2: Create `app/ai-chat/constants.ts`

```typescript
// ============================================
// WEBSOCKET CONFIGURATION
// ============================================

export const WS_CONFIG = {
  // Use environment variable or fallback to development server
  BASE_URL:
    process.env.NEXT_PUBLIC_SOCKET_BASEURL ||
    "wss://ezpz-be-dev.webcentriq.services/ws",
  WS_PATH: "/ai/chat",
} as const;

// ============================================
// AGENT CONFIGURATION
// ============================================

export const AI_AGENT_CONFIG = {
  // Default agent ID (can be overridden by env variable)
  AGENT_ID: Number(process.env.NEXT_PUBLIC_AI_ASSISTANT_AGENT_ID) || 6,
} as const;

// ============================================
// RECONNECTION CONFIGURATION
// ============================================

export const RECONNECTION_CONFIG = {
  MAX_ATTEMPTS: 5,
  BASE_DELAY: 1000, // 1 second
  MAX_DELAY: 30000, // 30 seconds
  BACKOFF_MULTIPLIER: 2,
} as const;

// ============================================
// WEBSOCKET CLOSE CODES
// ============================================

export const WS_CLOSE_CODES = {
  NORMAL_CLOSURE: 1000,
  GOING_AWAY: 1001,
  PROTOCOL_ERROR: 1002,
  ABNORMAL_CLOSURE: 1006,
  BAD_REQUEST: 4000,
  UNAUTHORIZED: 4001,
  FORBIDDEN: 4003,
} as const;

// ============================================
// MESSAGE TYPES
// ============================================

export const MESSAGE_TYPES = {
  // Incoming
  CONNECTION_ESTABLISHED: "connection_established",
  REQUEST_STARTED: "request_started",
  USER_MESSAGE: "user_message",
  THINKING: "thinking",
  ASSISTANT_PROCESSING: "assistant_processing",
  FUNCTION_CALL: "function_call",
  ASSISTANT_STREAMING: "assistant_streaming",
  ASSISTANT_STREAMING_CHUNK: "assistant_streaming_chunk",
  ASSISTANT_MESSAGE: "assistant_message",
  ERROR: "error",
  PONG: "pong",
  HISTORY: "history",
  // Outgoing
  CHAT_MESSAGE: "chat_message",
  PING: "ping",
  RESET_THREAD: "reset_thread",
  REQUEST_HISTORY: "history",
} as const;

// ============================================
// PERFORMANCE CONFIGURATION
// ============================================

export const PERFORMANCE_CONFIG = {
  MAX_MESSAGE_HISTORY: 100,
  CLEANUP_THRESHOLD: 50,
  PING_INTERVAL: 30000, // 30 seconds
  HISTORY_PAGE_SIZE: 50,
} as const;

// ============================================
// ERROR MESSAGES
// ============================================

export const ERROR_MESSAGES = {
  CONNECTION_FAILED:
    "Connection failed. Please check your internet and try again.",
  AUTHENTICATION_FAILED: "Authentication failed. Please log in again.",
  ACCESS_DENIED: "Access denied. Insufficient permissions.",
  INVALID_REQUEST: "Invalid request. Please refresh the page.",
  MESSAGE_SEND_FAILED: "Failed to send message. Please try again.",
  CONNECTION_NOT_READY: "Connection not ready. Please wait...",
} as const;
```

---

### Phase 2: Core Hook Refactoring (3-4 hours)

This is the most critical phase. Complete rewrite of `use-chat-ai-logic.ts` following StreamChat Guide patterns.

**Key Implementation Points**:

1. **Import agent_id from constants**:

```typescript
import { AI_AGENT_CONFIG } from "../constants";
```

2. **State Management**: Comprehensive state for streaming, processing, connection
3. **WebSocket URL Construction**: Profile-based, environment-aware
4. **Message Handler Router**: Switch statement for all message types
5. **Streaming Logic**: Chunk accumulation and final replacement
6. **Connection Management**: Close handling, exponential backoff reconnection
7. **Send Message**: Use `AI_AGENT_CONFIG.AGENT_ID` as default agent_id
8. **Cleanup**: Memory management, timer cleanup

**Detailed implementation steps**:

#### Step 1: State & Refs Setup

```typescript
export const useChatAiLogic = (): UseChatAiLogicReturn => {
  const { data: profileData } = useGetProfile();
  const { activeProject } = useProjectStore(); // Get active project for session ID

  // Core State
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [processingEvents, setProcessingEvents] = useState<ProcessingEvent[]>(
    []
  );
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");
  const [isThinking, setIsThinking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isHistoryEnd, setIsHistoryEnd] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [currentRequestId, setCurrentRequestId] = useState<string | null>(null);

  // Refs
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const pingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // WebSocket URL
  const [wsUrl, setWsUrl] = useState<string | null>(null);
  const token = CookieStore.get(COOKIE_TOKEN_NAME);

  // ... rest of implementation
};
```

#### Step 2: WebSocket Connection Setup

```typescript
// Build WebSocket URL with session ID format
const { activeProject } = useProjectStore();

useEffect(() => {
  if (profileData?.result?.id && token) {
    // Extract user ID (numeric, not UUID)
    const userId = profileData.result.id;

    // Get agent ID from configuration
    const agentId = AI_AGENT_CONFIG.AGENT_ID; // 6

    // Get project ID from active project store or use "project_not_indicated"
    const projectId = activeProject?.id || "project_not_indicated";

    // Build session ID: playground_{userId}_{agentId}_{projectId}
    // Example: playground_123_6_project_not_indicated
    // Example: playground_123_6_456
    const sessionId = `playground_${userId}_${agentId}_${projectId}`;

    // Construct full WebSocket URL
    const baseWsUrl = `${WS_CONFIG.BASE_URL}${WS_CONFIG.WS_PATH}/${sessionId}/`;
    setWsUrl(`${baseWsUrl}?bearer=${token}`);
  }
}, [profileData, token, activeProject]);

// WebSocket connection
const {
  sendMessage: sendWsMessage,
  lastMessage,
  readyState,
} = useWebSocket(wsUrl, {
  onOpen: () => {
    console.log("✅ WebSocket connected");
    setConnectionStatus("connected");
    reconnectAttemptsRef.current = 0;

    // Request history
    sendWsMessage(
      JSON.stringify({
        type: MESSAGE_TYPES.REQUEST_HISTORY,
        page: 1,
        page_size: PERFORMANCE_CONFIG.HISTORY_PAGE_SIZE,
      })
    );

    // Start ping interval
    pingIntervalRef.current = setInterval(() => {
      if (readyState === 1) {
        sendWsMessage(JSON.stringify({ type: MESSAGE_TYPES.PING }));
      }
    }, PERFORMANCE_CONFIG.PING_INTERVAL);
  },
  onClose: (event) => {
    console.log("❌ WebSocket disconnected", event.code);
    setConnectionStatus("disconnected");
    handleConnectionClose(event);
    if (pingIntervalRef.current) {
      clearInterval(pingIntervalRef.current);
      pingIntervalRef.current = null;
    }
  },
  onError: (error) => {
    console.error("🔴 WebSocket error", error);
    setConnectionStatus("error");
  },
  shouldReconnect: () => false, // Manual control
});
```

#### Step 3: Message Handler Router

```typescript
// Main message handler
useEffect(() => {
  if (lastMessage !== null) {
    try {
      const data: WebSocketMessage = JSON.parse(lastMessage.data);
      handleWebSocketMessage(data);
    } catch (error) {
      console.error("Failed to parse WebSocket message", error);
    }
  }
}, [lastMessage]);

const handleWebSocketMessage = useCallback(
  (data: WebSocketMessage) => {
    // Check request ID to prevent old message processing
    if ("request_id" in data && data.request_id) {
      if (
        currentRequestId &&
        data.request_id !== currentRequestId &&
        data.type !== MESSAGE_TYPES.REQUEST_STARTED
      ) {
        console.warn(`⚠️ Ignoring old request ${data.request_id}`);
        return;
      }
    }

    // Route to handlers
    switch (data.type) {
      case MESSAGE_TYPES.CONNECTION_ESTABLISHED:
        console.log("🔗 Connected:", data.session_id);
        break;
      case MESSAGE_TYPES.REQUEST_STARTED:
        setCurrentRequestId(data.request_id);
        break;
      case MESSAGE_TYPES.USER_MESSAGE:
        handleUserMessage(data);
        break;
      case MESSAGE_TYPES.THINKING:
        handleThinkingMessage(data);
        break;
      case MESSAGE_TYPES.ASSISTANT_PROCESSING:
        handleProcessingMessage(data);
        break;
      case MESSAGE_TYPES.FUNCTION_CALL:
        handleFunctionCallMessage(data);
        break;
      case MESSAGE_TYPES.ASSISTANT_STREAMING:
        handleStreamingStartMessage(data);
        break;
      case MESSAGE_TYPES.ASSISTANT_STREAMING_CHUNK:
        handleStreamingChunkMessage(data); // CRITICAL
        break;
      case MESSAGE_TYPES.ASSISTANT_MESSAGE:
        handleAssistantMessage(data);
        break;
      case MESSAGE_TYPES.ERROR:
        handleErrorMessage(data);
        break;
      case MESSAGE_TYPES.HISTORY:
        handleHistoryMessage(data);
        break;
      case MESSAGE_TYPES.PONG:
        console.log("🏓 Pong received");
        break;
      default:
        console.warn("Unknown message type:", data);
    }
  },
  [currentRequestId]
);
```

#### Step 4: Critical Streaming Handler

```typescript
// MOST IMPORTANT: Streaming chunk handler
const handleStreamingChunkMessage = (data: AssistantStreamingChunkMessage) => {
  setMessages((prev) => {
    // Find existing streaming message
    const streamingIndex = prev.findIndex(
      (msg) =>
        msg.id.startsWith("streaming-") &&
        msg.type === "assistant" &&
        msg.metadata?.is_streaming
    );

    if (streamingIndex >= 0) {
      // Update existing
      const updated = [...prev];
      updated[streamingIndex] = {
        ...updated[streamingIndex],
        content: data.accumulated_text,
        metadata: {
          ...updated[streamingIndex].metadata,
          is_streaming: !data.is_complete,
          is_final: false,
        },
      };
      return updated;
    } else {
      // Create new
      return [
        ...prev,
        {
          id: `streaming-${Date.now()}`,
          type: "assistant",
          content: data.accumulated_text,
          timestamp: data.timestamp,
          metadata: {
            is_streaming: !data.is_complete,
            is_final: false,
          },
        },
      ];
    }
  });

  if (data.is_complete) {
    setIsProcessing(false);
    setProcessingEvents([]);
  }
};
```

#### Step 5: Send Message with Agent ID

```typescript
const sendMessage = useCallback(
  (message: string): boolean => {
    if (!message.trim()) return false;
    if (readyState !== 1) {
      toast.error(ERROR_MESSAGES.CONNECTION_NOT_READY);
      return false;
    }

    const messageData: OutgoingChatMessage = {
      type: MESSAGE_TYPES.CHAT_MESSAGE,
      message: message.trim(),
      agent_id: AI_AGENT_CONFIG.AGENT_ID, // Use configured agent ID
    };

    try {
      sendWsMessage(JSON.stringify(messageData));
      return true;
    } catch (error) {
      console.error("Failed to send message", error);
      toast.error(ERROR_MESSAGES.MESSAGE_SEND_FAILED);
      return false;
    }
  },
  [readyState, sendWsMessage]
);
```

#### Step 6: Reconnection Logic

```typescript
const handleConnectionClose = useCallback((event: CloseEvent) => {
  setIsThinking(false);
  setIsProcessing(false);
  setProcessingEvents([]);

  switch (event.code) {
    case WS_CLOSE_CODES.UNAUTHORIZED:
      setConnectionStatus("error");
      toast.error(ERROR_MESSAGES.AUTHENTICATION_FAILED);
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
      break;
    case WS_CLOSE_CODES.FORBIDDEN:
      setConnectionStatus("error");
      toast.error(ERROR_MESSAGES.ACCESS_DENIED);
      break;
    case WS_CLOSE_CODES.BAD_REQUEST:
      setConnectionStatus("error");
      toast.error(ERROR_MESSAGES.INVALID_REQUEST);
      break;
    case WS_CLOSE_CODES.NORMAL_CLOSURE:
    case WS_CLOSE_CODES.GOING_AWAY:
      console.log("Normal closure");
      break;
    case WS_CLOSE_CODES.ABNORMAL_CLOSURE:
      setConnectionStatus("error");
      toast.error(ERROR_MESSAGES.CONNECTION_FAILED);
      break;
    default:
      attemptReconnection();
  }
}, []);

const attemptReconnection = useCallback(() => {
  if (reconnectAttemptsRef.current >= RECONNECTION_CONFIG.MAX_ATTEMPTS) {
    setConnectionStatus("error");
    toast.error(ERROR_MESSAGES.CONNECTION_FAILED);
    return;
  }

  const delay = Math.min(
    RECONNECTION_CONFIG.BASE_DELAY *
      Math.pow(
        RECONNECTION_CONFIG.BACKOFF_MULTIPLIER,
        reconnectAttemptsRef.current
      ),
    RECONNECTION_CONFIG.MAX_DELAY
  );

  setConnectionStatus("connecting");
  reconnectTimeoutRef.current = setTimeout(() => {
    reconnectAttemptsRef.current += 1;
    console.log(
      `🔄 Reconnect attempt ${reconnectAttemptsRef.current}/${RECONNECTION_CONFIG.MAX_ATTEMPTS}`
    );
    setWsUrl((prev) => prev); // Trigger reconnection
  }, delay);
}, []);
```

**Note**: Complete implementation includes all message handlers (user, thinking, processing, function_call, assistant, error, history). See StreamChat Guide for full patterns.

---

### Phase 3: Component Updates (2-3 hours)

#### Task 3.1: Create `chat-ai-processing-status.tsx`

```typescript
"use client";

import { Loader } from "@components/ui";
import { CheckCircle2, Code2, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProcessingEvent } from "../types";

type Props = {
  events: ProcessingEvent[];
  isProcessing: boolean;
};

export function ChatAiProcessingStatus({ events, isProcessing }: Props) {
  if (!isProcessing || events.length === 0) return null;

  return (
    <div className="space-y-2 py-2">
      <AnimatePresence mode="popLayout">
        {events.map((event) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            {event.type === "thinking" && (
              <Loader variant="loading-dots" size="sm" />
            )}
            {event.type === "function_call" && event.status === "started" && (
              <Code2 className="size-4 animate-pulse" />
            )}
            {event.type === "function_call" && event.status === "completed" && (
              <CheckCircle2 className="size-4 text-green-500" />
            )}
            {event.type === "assistant_processing" &&
              event.status === "streaming" && (
                <Sparkles className="size-4 animate-pulse" />
              )}
            <span>{event.message}</span>
            {event.execution_time && (
              <span className="text-xs">
                {event.execution_time.toFixed(2)}s
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
```

#### Task 3.2: Update `chat-ai-container.tsx`

```typescript
"use client";

import { Loader } from "@components/ui";
import {
  ChatContainer,
  Markdown,
  Message,
  MessageAvatar,
  MessageContent,
} from "@components/ui/prompt-kit";
import { cn } from "@lib/utils";
import { useEffect, useRef } from "react";
import { useChatAiLogic } from "../hooks/use-chat-ai-logic";
import { ChatAiPromptInput } from "./chat-ai-prompt-input";
import { ChatAiProcessingStatus } from "./chat-ai-processing-status";

export function ChatAiContainer() {
  const {
    messages,
    processingEvents,
    sendMessage,
    isThinking,
    isProcessing,
    isReady,
    connectionStatus,
    isInitialLoad,
  } = useChatAiLogic();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current && !isInitialLoad) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isInitialLoad]);

  return (
    <>
      {/* Connection Status */}
      {connectionStatus !== "connected" && (
        <div
          className={cn(
            "px-4 py-2 text-center text-sm",
            connectionStatus === "connecting" &&
              "bg-yellow-500/10 text-yellow-600",
            connectionStatus === "disconnected" && "bg-red-500/10 text-red-600",
            connectionStatus === "error" && "bg-red-500/20 text-red-700"
          )}
        >
          {connectionStatus === "connecting" && "Connecting..."}
          {connectionStatus === "disconnected" && "Disconnected"}
          {connectionStatus === "error" && "Connection Error"}
        </div>
      )}

      {/* Messages */}
      <ChatContainer className="flex-1 space-y-4 py-4">
        {isInitialLoad && (
          <div className="flex justify-center py-8">
            <Loader variant="spinner" size="lg" text="Loading..." />
          </div>
        )}

        {messages.map((message) => {
          const isAssistant = message.type === "assistant";
          const isStreaming = message.metadata?.is_streaming;

          return (
            <Message
              key={message.id}
              className={isAssistant ? "justify-start" : "justify-end"}
            >
              {isAssistant && (
                <MessageAvatar src="/avatars/ai.png" alt="AI" fallback="AI" />
              )}
              <div className="max-w-[85%] sm:max-w-[75%]">
                {isAssistant ? (
                  <div className="prose dark:prose-invert dark:bg-sidebar">
                    <Markdown>{message.content}</Markdown>
                    {isStreaming && (
                      <span className="inline-block h-5 w-1 animate-pulse bg-primary ml-1" />
                    )}
                  </div>
                ) : (
                  <MessageContent className="bg-primary text-primary-foreground">
                    {message.content}
                  </MessageContent>
                )}
              </div>
            </Message>
          );
        })}
        <div ref={messagesEndRef} />
      </ChatContainer>

      {/* Processing Status */}
      <div className="px-4">
        <ChatAiProcessingStatus
          events={processingEvents}
          isProcessing={isProcessing || isThinking}
        />
      </div>

      {/* Input */}
      <ChatAiPromptInput
        sendMessage={sendMessage}
        isReady={isReady}
        isProcessing={isProcessing}
      />
    </>
  );
}
```

#### Task 3.3: Update `chat-ai-prompt-input.tsx`

```typescript
"use client";

import { Button } from "@components/ui";
import {
  PromptInput,
  PromptInputAction,
  PromptInputActions,
  PromptInputTextarea,
} from "@components/ui/prompt-kit";
import { ArrowUp, Square } from "lucide-react";
import { useState } from "react";

type Props = {
  sendMessage: (message: string) => boolean;
  isReady: boolean;
  isProcessing?: boolean;
};

export function ChatAiPromptInput({
  sendMessage,
  isReady,
  isProcessing = false,
}: Props) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!input.trim() || !isReady) return;
    setIsLoading(true);
    const success = sendMessage(input);
    if (success) setInput("");
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isDisabled = !isReady || isLoading || isProcessing;

  return (
    <div className="flex w-full items-center justify-center pt-2 px-4 pb-4">
      <PromptInput
        value={input}
        onValueChange={setInput}
        isLoading={isLoading}
        onSubmit={handleSubmit}
        className="w-full"
      >
        <PromptInputTextarea
          placeholder={
            isProcessing
              ? "AI is responding..."
              : !isReady
              ? "Connecting..."
              : "Ask me anything..."
          }
          disabled={isDisabled}
          onKeyDown={handleKeyDown}
        />
        <PromptInputActions className="justify-end pt-2">
          <PromptInputAction tooltip={isLoading ? "Stop" : "Send"}>
            <Button
              variant="default"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={handleSubmit}
              disabled={isDisabled || input.length === 0}
            >
              {isLoading || isProcessing ? (
                <Square className="size-5 fill-current" />
              ) : (
                <ArrowUp className="size-5" />
              )}
            </Button>
          </PromptInputAction>
        </PromptInputActions>
      </PromptInput>
    </div>
  );
}
```

---

### Phase 4: Error Handling & Refinement (1-2 hours)

Test all error scenarios:

- Network disconnection during streaming
- Rapid message sending
- Sidebar close during streaming
- Token expiration (4001)
- Permission errors (4003)
- Invalid requests (4000)
- Abnormal closures (1006)

Verify reconnection logic works with exponential backoff.

---

### Phase 5: Testing & Polish (1-2 hours)

#### Testing Checklist

- [ ] Sidebar connects on open
- [ ] Messages send/receive correctly
- [ ] History loads on connection
- [ ] Text streams smoothly chunk-by-chunk
- [ ] Streaming cursor visible
- [ ] Final message replaces streaming message
- [ ] Thinking indicator shows/clears
- [ ] Function calling events display
- [ ] Reconnection works (test network loss)
- [ ] Exponential backoff observable
- [ ] Max 5 reconnection attempts
- [ ] Error messages display correctly
- [ ] No UI lag during streaming
- [ ] Long conversations remain smooth
- [ ] Memory cleanup works

#### Code Quality

- [ ] Remove debug console.logs
- [ ] Add JSDoc comments
- [ ] Run Prettier
- [ ] Fix ESLint warnings
- [ ] Update `app/ai-chat/index.ts` exports

---

## Acceptance Criteria

### Core Functionality ✅

- [ ] AI responses stream progressively in real-time
- [ ] Streaming text smooth without flickering
- [ ] Processing status indicators show correctly
- [ ] Function calling events display
- [ ] Messages maintain proper order
- [ ] Final messages replace streaming placeholders

### Connection Management ✅

- [ ] WebSocket connects on sidebar open
- [ ] Reconnects automatically (max 5 attempts)
- [ ] Exponential backoff works (1s, 2s, 4s, 8s, 16s)
- [ ] Connection status clearly displayed
- [ ] Ping/pong maintains connection health

### User Experience ✅

- [ ] No UI lag during streaming
- [ ] Input disabled during streaming
- [ ] Clear visual feedback for all states
- [ ] User-friendly error messages
- [ ] Streaming cursor indicator visible

### Error Handling ✅

- [ ] Close codes handled (4000, 4001, 4003, 1006)
- [ ] Token expiration redirects to login
- [ ] Network errors show helpful messages
- [ ] No infinite reconnection loops

### Code Quality ✅

- [ ] All TypeScript types defined
- [ ] Proper cleanup of connections/timers
- [ ] No memory leaks
- [ ] Follows project conventions
- [ ] Proper React hook usage

### Configuration ✅

- [ ] Agent ID configured in .env.local
- [ ] Environment variable properly used
- [ ] Works across dev/staging/prod

---

## Risks & Considerations

1. **WebSocket Stability**: Implement robust reconnection with exponential backoff
2. **Message Ordering**: Use request ID tracking and unique message IDs
3. **Performance**: Limit message history to 100 (cleanup to 50)
4. **Memory Leaks**: Comprehensive cleanup in useEffect
5. **Streaming Readability**: Let server pace chunks naturally

---

## Implementation Checklist

### Before Starting

- [ ] Review StreamChat Assistant Guide thoroughly
- [ ] Understand existing chat architecture (`app/_components/chat`)
- [ ] Verify WebSocket server access: `wss://ezpz-be-dev.webcentriq.services/ws/ai/chat/`
- [ ] Add environment variables to `.env.local`:
  - `NEXT_PUBLIC_AI_ASSISTANT_AGENT_ID=6`
  - `NEXT_PUBLIC_SOCKET_BASEURL=wss://ezpz-be-dev.webcentriq.services/ws`
- [ ] Ensure data availability:
  - User ID from `profileData.result.id` (numeric id, not UUID)
  - Active project ID from `useProjectStore().activeProject.id` (optional)

### Phase 1: Types & Constants (30-45 min)

- [ ] Update `types.ts` with all WebSocket types
- [ ] Create `constants.ts` with configuration
- [ ] Add `AI_AGENT_CONFIG` with agent_id

### Phase 2: Hook Refactoring (3-4 hours)

- [ ] Implement state variables
- [ ] WebSocket URL construction
- [ ] Connection event handlers
- [ ] Message handler router
- [ ] All individual message handlers
- [ ] Streaming chunk handler (CRITICAL)
- [ ] Connection close & reconnection
- [ ] Send message with agent_id
- [ ] Cleanup logic

### Phase 3: Components (2-3 hours)

- [ ] Create `ChatAiProcessingStatus`
- [ ] Update `ChatAiContainer`
- [ ] Update `ChatAiPromptInput`
- [ ] Update exports in `index.ts`

### Phase 4: Testing (1-2 hours)

- [ ] Test all error scenarios
- [ ] Test reconnection
- [ ] Test streaming
- [ ] Test processing status

### Phase 5: Polish (1 hour)

- [ ] Remove debug logs
- [ ] Add comments
- [ ] Format code
- [ ] Fix linting

---

## Notes

- **Agent ID = 6** configured in `.env.local` as `NEXT_PUBLIC_AI_ASSISTANT_AGENT_ID`
- **WebSocket Server**: Using secure WebSocket `wss://ezpz-be-dev.webcentriq.services/ws`
- **WebSocket URL**: Configured via `NEXT_PUBLIC_SOCKET_BASEURL` environment variable
- **Session ID Format**: `playground_{userId}_{agentId}_{projectId}`
  - `userId`: Numeric user ID (from `profileData.result.id`, not UUID)
  - `agentId`: AI agent ID (6)
  - `projectId`: Active project ID (from `useProjectStore().activeProject.id`) or "project_not_indicated" if no project
  - Example: `playground_123_6_project_not_indicated`
  - Example: `playground_123_6_456` (with active project)
- This refactoring maintains existing sidebar structure
- No new pages or routes created
- Focus on streaming and real-time feedback
- StreamChat Guide is the source of truth for message formats
- Request ID tracking is CRITICAL
- Exponential backoff required for reconnection
- Memory management important (limit history)

---

**Document Status**: 📝 PLANNED  
**Estimated Time**: 8-12 hours  
**Complexity**: High  
**Dependencies**: WebSocket server (ezpz-be-dev.webcentriq.services), profile UUID, authentication token, agent_id = 6
