# AI Chat Sidebar - Streaming WebSocket Refactor

## Overview

Refactor the existing AI chat sidebar (`app/ai-chat`) to implement proper WebSocket streaming functionality with real-time message streaming, processing status updates, and function calling support. This refactoring will upgrade the current basic WebSocket implementation to match the architecture described in the StreamChat Assistant Chat Guide, providing a more robust and feature-rich AI assistant experience in the sidebar.

**Why**: The current implementation uses basic WebSocket communication without streaming support. Users experience delays and lack real-time feedback during AI processing. This refactor will provide progressive text streaming, processing status indicators, and better error handling for an improved user experience.

## Requirements

### Functional Requirements

1. **Streaming Response Handling**

   - Display AI responses progressively as text chunks arrive
   - Show streaming status indicators during message generation
   - Support accumulated text updates with smooth rendering
   - Handle streaming completion states properly

2. **Processing Status Events**

   - Display "thinking" status when AI is processing
   - Show function calling status updates in real-time
   - Display processing events (e.g., "Searching documentation...", "Analyzing code...")
   - Clear status indicators when processing completes

3. **Enhanced Message Management**

   - Support multiple message types (user, assistant, system, streaming)
   - Handle message metadata (tokens used, model, processing time)
   - Maintain proper message ordering during streaming
   - Deduplicate messages by unique identifiers

4. **Connection Management**

   - Implement automatic reconnection with exponential backoff
   - Handle connection status states (connecting, connected, disconnected, error)
   - Graceful degradation on connection failures
   - Token refresh logic for long-lived sessions

5. **Error Handling**

   - Display user-friendly error messages for connection failures
   - Handle WebSocket close codes appropriately (4000, 4001, etc.)
   - Implement retry logic for transient failures
   - Prevent infinite reconnection loops

6. **Session Management**
   - Support persistent conversation threads
   - Load chat history on connection
   - Clear chat history on request
   - Maintain session state across reconnections

### Technical Requirements

- Use WebSocket protocol for real-time bidirectional communication
- Implement proper TypeScript types for all message formats
- Follow React best practices (hooks, memoization, cleanup)
- Ensure responsive UI during streaming
- Maintain compatibility with existing right sidebar infrastructure
- Performance: Handle streaming updates without UI lag
- Accessibility: Proper ARIA labels for loading states

### Business Requirements

- Seamless user experience with minimal perceived latency
- Clear visual feedback for all processing states
- Professional error messaging and recovery options
- Maintain feature parity with current onboarding chat

## Technical Approach

### Architecture Decisions

1. **Hook Architecture**

   - Refactor `useChatAiLogic` to implement comprehensive WebSocket streaming
   - Create separate hooks for specific concerns:
     - `use-chat-ai-logic.ts` - Main WebSocket logic and state management
     - `use-chat-ai-streaming.ts` (optional) - Streaming response handling
     - `use-chat-ai-connection.ts` (optional) - Connection management and reconnection

2. **Message Type System**

   - Define comprehensive TypeScript types for all WebSocket message formats
   - Support incoming message types:
     - `connection_established`
     - `user_message_received`
     - `assistant_thinking`
     - `function_calling`
     - `assistant_streaming`
     - `assistant_streaming_chunk`
     - `assistant_message`
     - `error`
   - Support outgoing message types:
     - `chat_message`
     - `ping`
     - `thread_reset`
     - `history`

3. **State Management Pattern**

   - Use React useState for component-specific state
   - Implement refs for WebSocket instance and reconnection timers
   - Use callback functions to prevent stale closures
   - Properly cleanup intervals/timeouts on unmount

4. **Component Architecture**

   - Keep existing component structure:
     - `ChatAiTrigger` - Sidebar trigger button (minimal changes)
     - `ChatAiContainer` - Main chat container (update to show streaming)
     - `ChatAiPromptInput` - Input component (minimal changes)
   - Add new components if needed:
     - `ChatAiProcessingStatus` - Display processing events
     - `ChatAiStreamingMessage` - Handle streaming message display

5. **WebSocket Connection Strategy**
   - Establish connection on sidebar open
   - Maintain connection while sidebar is open
   - Close connection gracefully on sidebar close
   - Implement exponential backoff for reconnection (1s, 2s, 4s, 8s, 16s, max 30s)
   - Maximum 5 reconnection attempts before giving up

### Key Components/Files to Modify

**Existing Files to Refactor:**

- `app/ai-chat/hooks/use-chat-ai-logic.ts` - Main refactor target
- `app/ai-chat/types.ts` - Add new message type definitions
- `app/ai-chat/components/chat-ai-container.tsx` - Update for streaming display
- `app/ai-chat/components/chat-ai-prompt-input.tsx` - Minor updates if needed
- `app/ai-chat/index.ts` - Export new components/hooks

**New Files to Create:**

- `app/ai-chat/hooks/use-chat-ai-connection.ts` (optional) - Connection management
- `app/ai-chat/components/chat-ai-processing-status.tsx` - Processing indicators
- `app/ai-chat/constants.ts` - WebSocket constants and configurations

### Dependencies

**Existing Dependencies (Already in project):**

- `react-use-websocket` - WebSocket hook (already used)
- `@components/ui/prompt-kit` - Chat UI components (already used)
- `@components/ui/loader` - Loading indicators (already used)
- `lucide-react` - Icons (already used)

**No new dependencies required**

### WebSocket Configuration

```typescript
// Connection URL patterns
// Development: ws://0.0.0.0:5566/ws/ai/chat/{sessionId}/?bearer={token}
// Production: wss://{host}/ws/ai/chat/{sessionId}/?bearer={token}

// Reconnection settings
MAX_RECONNECT_ATTEMPTS = 5
BASE_DELAY = 1000ms
MAX_DELAY = 30000ms
```

## Implementation Plan

### Phase 1: Type System and Constants (30 minutes)

1. **Update `app/ai-chat/types.ts`**

   - Add comprehensive WebSocket message types
   - Define `ChatMessage` type with metadata
   - Define `ProcessingEvent` type
   - Define `ConnectionStatus` type
   - Add streaming-specific types

2. **Create `app/ai-chat/constants.ts`**
   - Define WebSocket configuration constants
   - Define reconnection settings
   - Define message type enums/constants

### Phase 2: Core Hook Refactoring (2-3 hours)

1. **Refactor `use-chat-ai-logic.ts`**

   - Add new state variables:
     - `processingEvents`
     - `connectionStatus`
     - `isProcessing`
     - `currentRequestId`
   - Implement message handler for all message types
   - Add streaming message handling
   - Implement processing status handling
   - Add reconnection logic with exponential backoff
   - Implement proper cleanup functions

2. **Connection Management**

   - Implement `connectWebSocket` function
   - Implement `disconnectWebSocket` function
   - Add `handleConnectionClose` logic
   - Add exponential backoff reconnection
   - Handle WebSocket error states

3. **Message Handling**
   - Create `handleWebSocketMessage` function
   - Handle streaming chunk accumulation
   - Update message list with streaming messages
   - Manage processing events array
   - Handle final message replacement

### Phase 3: Component Updates (1-2 hours)

1. **Update `chat-ai-container.tsx`**

   - Add processing status display
   - Update message rendering for streaming states
   - Add streaming message indicators
   - Implement connection status display
   - Add reconnection UI feedback

2. **Create `chat-ai-processing-status.tsx`**

   - Display processing events list
   - Show thinking indicator
   - Show function calling status
   - Animated status transitions

3. **Update `chat-ai-prompt-input.tsx`**

   - Disable input during streaming
   - Add stop generation button
   - Update loading states
   - Handle connection status

4. **Update `chat-ai-trigger.tsx`** (if needed)
   - Add connection status indicator badge
   - Update disabled states

### Phase 4: Error Handling & Reconnection (1 hour)

1. **Implement Error Handling**

   - Handle WebSocket close codes (4000, 4001, 1006)
   - Display user-friendly error messages
   - Implement error recovery UI
   - Add error logging

2. **Implement Reconnection Logic**

   - Exponential backoff calculation
   - Reconnection attempt counter
   - Maximum attempt limiting
   - Reconnection UI feedback

3. **Add Toast Notifications**
   - Connection lost notifications
   - Reconnection success notifications
   - Error notifications
   - Processing status notifications (optional)

### Phase 5: Testing & Polish (1-2 hours)

1. **Manual Testing**

   - Test streaming responses
   - Test reconnection scenarios
   - Test error handling
   - Test long conversations
   - Test multiple sidebar open/close cycles

2. **Edge Case Testing**

   - Network disconnection during streaming
   - Rapid message sending
   - Sidebar close during streaming
   - Token expiration handling
   - Browser refresh during active session

3. **UI/UX Polish**

   - Smooth animations for streaming text
   - Loading state transitions
   - Connection status indicators
   - Error message styling
   - Processing event styling

4. **Code Cleanup**
   - Remove unused code
   - Add proper comments
   - Format code consistently
   - Update exports in index.ts

## Acceptance Criteria

### Core Functionality

- ✅ AI responses stream progressively in real-time
- ✅ Streaming text appears smoothly without flickering
- ✅ Processing status indicators appear during AI thinking
- ✅ Function calling events display with appropriate status messages
- ✅ Messages maintain proper order during streaming
- ✅ Final messages replace streaming placeholders correctly

### Connection Management

- ✅ WebSocket connects automatically when sidebar opens
- ✅ Connection reconnects automatically on failure (up to 5 attempts)
- ✅ Exponential backoff prevents rapid reconnection attempts
- ✅ Connection status clearly displayed to users
- ✅ Graceful handling of connection errors

### User Experience

- ✅ No UI lag or stuttering during message streaming
- ✅ Input disabled appropriately during streaming
- ✅ Clear visual feedback for all processing states
- ✅ Error messages are user-friendly and actionable
- ✅ Smooth transitions between connection states

### Error Handling

- ✅ WebSocket close codes handled appropriately
- ✅ Token expiration handled gracefully
- ✅ Network errors display helpful messages
- ✅ Failed reconnections don't cause infinite loops
- ✅ Errors logged for debugging purposes

### Code Quality

- ✅ All TypeScript types properly defined
- ✅ Proper cleanup of WebSocket connections
- ✅ No memory leaks from uncleaned timers/intervals
- ✅ Code follows project conventions
- ✅ Proper use of React hooks and dependencies

### Compatibility

- ✅ Works with existing right sidebar infrastructure
- ✅ Compatible with `useRightSidebar` hook
- ✅ Maintains existing trigger button functionality
- ✅ No breaking changes to external APIs

## Risks & Considerations

### Technical Risks

1. **WebSocket Connection Stability**

   - **Risk**: Frequent disconnections in production environment
   - **Mitigation**: Implement robust reconnection logic with exponential backoff
   - **Fallback**: Display clear error states and manual reconnect option

2. **Message Ordering During Streaming**

   - **Risk**: Messages may arrive out of order or duplicated
   - **Mitigation**: Use unique message IDs and timestamps for deduplication
   - **Fallback**: Implement message sorting by timestamp

3. **Performance with Long Conversations**

   - **Risk**: Large message history may cause performance issues
   - **Mitigation**: Implement message pagination/windowing
   - **Consideration**: Limit displayed messages to recent 50-100

4. **Memory Leaks**
   - **Risk**: WebSocket connections or timers not properly cleaned up
   - **Mitigation**: Thorough cleanup in useEffect return functions
   - **Testing**: Test multiple sidebar open/close cycles

### UX Considerations

1. **Streaming Text Readability**

   - **Consideration**: Fast streaming may be hard to read
   - **Solution**: Implement smooth text rendering with appropriate delays
   - **Alternative**: Add option to wait for complete response

2. **Connection Status Visibility**

   - **Consideration**: Users may not notice disconnection
   - **Solution**: Prominent connection status indicator
   - **Enhancement**: Toast notifications for status changes

3. **Error Recovery**
   - **Consideration**: Users need clear path to recover from errors
   - **Solution**: Manual reconnect button and clear instructions
   - **Enhancement**: Automatic retry with progress indicator

### Alternative Approaches Considered

1. **HTTP Polling Instead of WebSocket**

   - **Rejected**: Real-time streaming requires WebSocket for efficiency
   - **Reason**: Polling adds unnecessary latency and server load

2. **Server-Sent Events (SSE)**

   - **Rejected**: Need bidirectional communication for user messages
   - **Reason**: WebSocket provides better two-way communication

3. **Separate Hook for Connection Management**

   - **Under Consideration**: May improve code organization
   - **Decision**: Start with single hook, split if becomes too complex

4. **Using Native WebSocket vs react-use-websocket**
   - **Decision**: Continue using react-use-websocket for React integration
   - **Reason**: Already in use, provides good abstractions

### Impact on Existing Functionality

1. **Right Sidebar Infrastructure**

   - **Impact**: Minimal - uses existing `useRightSidebar` hook
   - **Testing**: Verify sidebar open/close functionality

2. **Onboarding Chat**

   - **Impact**: None - separate implementation
   - **Note**: Consider aligning implementations in future

3. **Profile Data Fetching**

   - **Impact**: None - continues using `useGetProfile`
   - **Note**: Ensure profile data available before connection

4. **Authentication**
   - **Impact**: Minimal - continues using existing token management
   - **Enhancement**: May need token refresh logic for long sessions

## Implementation Checklist

### Before Starting

- [ ] Review StreamChat Assistant Guide document thoroughly
- [ ] Understand existing chat component architecture
- [ ] Set up development environment with WebSocket server access
- [ ] Verify WebSocket endpoint availability and authentication

### Type System

- [ ] Define `WebSocketMessage` base type
- [ ] Define all incoming message types
- [ ] Define all outgoing message types
- [ ] Define `ProcessingEvent` type
- [ ] Define `ConnectionStatus` type
- [ ] Define streaming-specific metadata types
- [ ] Create constants file with configurations

### Hook Implementation

- [ ] Refactor `useChatAiLogic` state variables
- [ ] Implement `handleWebSocketMessage` function
- [ ] Implement streaming chunk handling
- [ ] Implement processing status handling
- [ ] Implement connection management
- [ ] Implement reconnection logic with exponential backoff
- [ ] Add proper cleanup functions
- [ ] Handle all WebSocket close codes
- [ ] Implement error handling

### Component Updates

- [ ] Update `ChatAiContainer` for streaming display
- [ ] Create `ChatAiProcessingStatus` component
- [ ] Update `ChatAiPromptInput` for streaming states
- [ ] Add connection status indicator
- [ ] Implement smooth streaming animations
- [ ] Add error state displays
- [ ] Update loading states

### Testing

- [ ] Test basic message sending/receiving
- [ ] Test streaming response display
- [ ] Test processing status indicators
- [ ] Test reconnection on disconnect
- [ ] Test error handling for various close codes
- [ ] Test sidebar open/close with active connection
- [ ] Test long conversation performance
- [ ] Test rapid message sending
- [ ] Test token expiration handling
- [ ] Test browser refresh during active chat

### Polish & Documentation

- [ ] Add code comments for complex logic
- [ ] Update exports in index.ts
- [ ] Format code consistently
- [ ] Remove debug console logs
- [ ] Add proper error logging
- [ ] Document any deviations from plan
- [ ] Update this document with implementation results

---

## Notes

- This refactoring maintains the existing sidebar structure and only enhances the WebSocket implementation
- No new pages or routes are created
- Existing trigger button and sidebar integration remain unchanged
- Focus is on improving real-time communication and user feedback
- Implementation should be backwards compatible with existing chat history
