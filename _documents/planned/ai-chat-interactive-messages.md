# AI Chat Interactive Messages with Selectable Options

## Overview

Enhance the AI chat system to support interactive messages with selectable options, allowing users to respond to AI prompts through UI interactions (buttons, checkboxes) rather than only text input. This includes support for confirmations, task selections, multiple-choice questions, and disabled states with explanatory tooltips.

**Why**: Currently, AI responses are purely text-based markdown. When the AI presents options (e.g., "Would you like to: a) Purchase credits, b) Reduce scope, c) Cancel"), users must type their response. This creates friction and potential miscommunication. Interactive UI elements provide clearer intent and better UX.

## Requirements

### Functional Requirements

1. **Structured Data Support**

   - AI responses can include optional structured data alongside text content
   - Support multiple interaction types: confirmations, task lists, multiple-choice, forms
   - Backward compatible - existing text-only messages continue working

2. **Confirmation Dialogs**

   - Present 2-4 action options with labels and descriptions
   - Support single-selection mode
   - Visual variants: info, warning, error, success
   - Track user selection and send response back to AI

3. **Task List Selection**

   - Display task items with details (title, credits, description)
   - Support single or multiple selection modes
   - Show total credits and allow filtering/sorting
   - Bulk actions (select all, confirm selected)

4. **Disabled States**

   - Options can be disabled with clear reasoning
   - Show tooltip/popover explaining why option is unavailable
   - Display alternative actions or estimated availability time
   - Visual differentiation (opacity, cursor, icon)

5. **User Selection Tracking**
   - Track which options user selected
   - Store timestamp and confirmation status
   - Send selection back through WebSocket
   - Persist selection state in message history

### Technical Requirements

- TypeScript strict mode compliance
- Zero breaking changes to existing message handling
- WebSocket message size under 100KB
- UI rendering performance < 16ms per message
- Accessible (keyboard navigation, screen readers)
- Mobile-responsive design

### Business Requirements

- Reduce user friction in credit purchase flow
- Improve task selection accuracy (reduce errors)
- Enable A/B testing of different option presentations
- Track user interaction patterns for analytics

## Technical Approach

### Architecture Decisions

1. **Type System Enhancement**

   - Extend `StreamChunkMessage` type with optional `structured_data` field
   - Create discriminated union types for different interaction modes
   - Add `user_selection` field to track responses

2. **Component Architecture**

   - Create new `ChatAiInteractiveMessage` component as wrapper
   - Separate sub-components for each interaction type:
     - `ChatAiConfirmationSelector`
     - `ChatAiTaskListSelector`
     - `ChatAiMultipleChoiceSelector`
   - Reuse existing `@components/ui` components (Button, Card, Checkbox, etc.)

3. **Message Flow**
   - Server includes `structured_data` in stream_chunk messages
   - Frontend detects structured data and renders interactive UI
   - User interaction triggers selection state update
   - Confirmation sends new message through WebSocket
   - Selection persists in message history

### Key Components/Files to Modify

**New Files:**

- `app/ai-chat/components/chat-ai-interactive-message.tsx` - Main wrapper
- `app/ai-chat/components/chat-ai-confirmation-selector.tsx` - Confirmation UI
- `app/ai-chat/components/chat-ai-task-list-selector.tsx` - Task selection UI
- `app/ai-chat/components/chat-ai-disabled-option-tooltip.tsx` - Disabled state UI

**Modified Files:**

- `app/ai-chat/types.ts` - Add new types for structured data
- `app/ai-chat/hooks/use-chat-ai-logic.ts` - Handle selection messages
- `app/ai-chat/components/chat-ai-assistant-message.tsx` - Detect structured data
- `app/ai-chat/components/chat-ai-message.tsx` - Route to interactive component

**Dependencies:**

- Use existing `@components/ui` components (Button, Card, Tooltip, Badge, Checkbox)
- No new package installations required

### Database Changes

None - all state managed client-side and through WebSocket messages.

### WebSocket Message Format

**Important**:

- `structured_data` is **ONLY** sent on `stream_complete` events, never during `stream_chunk` streaming
- `structured_data` is **OPTIONAL** - it's only included if the AI has interactive questions for the user
- If there are no questions, `stream_complete` is sent without `structured_data`

**Actual `stream_complete` Message Structure:**

When streaming is complete and the AI has interactive questions, the socket emits a `stream_complete` event with the following structure:

```json
{
  "type": "stream_complete",
  "structured_data": {
    "type": "multiple-choice-question",
    "options": [
      {
        "id": 1,
        "label": "Yes, submit to team",
        "value": "yes"
      },
      {
        "id": 2,
        "label": "No, I need to modify it",
        "value": "no"
      },
      {
        "id": 3,
        "label": "Let me think about it",
        "value": "maybe"
      }
    ],
    "question": "I've created draft request #66 for this feature. Would you like me to submit it to the team?",
    "variant": "single-choice"
  }
}
```

**Field Descriptions:**

- `type`: Always `"stream_complete"` for end-of-stream messages
- `structured_data`: Object containing interactive elements
  - `type`: Interaction type (`"multiple-choice-question"`, `"confirmation"`, `"task-list"`, etc.)
  - `options`: Array of selectable options
    - `id`: Unique identifier for the option
    - `label`: Display text for the option
    - `value`: Value to send back when selected
  - `question`: The question or prompt text to display
  - `variant`: Selection mode (`"single-choice"`, `"multiple-choice"`)

**User Selection Response Format:**

When user selects an option, send back:

```json
{
  "type": "user_selection",
  "message_id": "msg_123",
  "selection": {
    "option_ids": [1],
    "values": ["yes"],
    "timestamp": "2025-10-16T10:30:00Z"
  }
}
```

## Implementation Plan

### Phase 1: Type System & Data Structures (2 hours)

1. Update `app/ai-chat/types.ts`:

   ```typescript
   // Option type for interactive choices
   type InteractiveOption = {
     id: number;
     label: string;
     value: string;
     disabled?: boolean;
     disabledReason?: string;
   };

   // Structured data types
   type MultipleChoiceQuestionData = {
     type: "multiple-choice-question";
     question: string;
     options: InteractiveOption[];
     variant: "single-choice" | "multiple-choice";
   };

   type ConfirmationData = {
     type: "confirmation";
     question: string;
     options: InteractiveOption[];
     variant: "default" | "warning" | "error" | "success";
   };

   type TaskListData = {
     type: "task-list";
     question: string;
     tasks: Array<{
       id: number;
       title: string;
       description?: string;
       credits: number;
       disabled?: boolean;
       disabledReason?: string;
     }>;
     variant: "single-select" | "multi-select";
   };

   type StructuredData =
     | MultipleChoiceQuestionData
     | ConfirmationData
     | TaskListData;

   // User selection tracking
   type UserSelection = {
     option_ids: number[];
     values: string[];
     timestamp: string;
   };

   // Extend StreamChunkMessage
   type StreamChunkMessage = {
     type: "stream_chunk" | "stream_complete";
     content?: string;
     structured_data?: StructuredData;
   };

   // Extend ChatMessage
   type ChatMessage = {
     // ... existing fields
     structured_data?: StructuredData;
     user_selection?: UserSelection;
   };
   ```

2. Update `app/ai-chat/constants.ts`:
   ```typescript
   // Structured data type constants
   export const STRUCTURED_DATA_TYPES = {
     MULTIPLE_CHOICE: "multiple-choice-question",
     CONFIRMATION: "confirmation",
     TASK_LIST: "task-list",
   } as const;
   // Selection action type constants
   export const SELECTION_ACTION_TYPE = "user_selection";
   ```

### Phase 2: Interactive Message Components (4 hours)

1. Create `chat-ai-interactive-message.tsx`:

   - Main wrapper component with type detection
   - Route to appropriate sub-component based on `structured_data.type`
   - Handle selection callbacks
   - Manage confirmation state

2. Create `chat-ai-confirmation-selector.tsx`:

   - Display question and options as buttons
   - Support variant styling (default, outline, destructive)
   - Handle single selection
   - Show confirmation state after selection
   - Emit selection event

3. Create `chat-ai-task-list-selector.tsx`:

   - Display task items in Card components
   - Checkbox for multiple selection, Radio for single
   - Show credits and descriptions
   - Display total selected credits
   - Bulk selection controls

4. Create `chat-ai-disabled-option-tooltip.tsx`:
   - Reusable tooltip component for disabled states
   - Show disabled reason and detailed info
   - Info icon with hover/click behavior
   - Support alternative action links

### Phase 3: Message Handler Integration (3 hours)

1. Update `chat-ai-assistant-message.tsx`:

   - Check for `structured_data` in message
   - Conditionally render `ChatAiInteractiveMessage` vs `ChatAiStreamedMessage`
   - Pass selection callback

2. Update `use-chat-ai-logic.ts`:

   - Add `handleUserSelection` function
   - Send selection through WebSocket as new message type
   - Update message in state with user selection
   - Create outgoing message type for selections

3. Update message state management:
   - Persist selection in message history
   - Update UI to show confirmed selections
   - Disable options after confirmation

### Phase 4: Styling & Accessibility (2 hours)

1. Style components with Tailwind CSS:

   - Responsive design (mobile-first)
   - Proper spacing and visual hierarchy
   - Disabled state styling (opacity, cursor)
   - Hover and focus states

2. Accessibility implementation:
   - Keyboard navigation (Tab, Enter, Space)
   - ARIA labels and roles
   - Screen reader announcements
   - Focus management

### Phase 5: Testing & Documentation (2 hours)

1. Manual testing:

   - Test all interaction types
   - Test disabled states and tooltips
   - Test selection persistence
   - Test mobile responsiveness
   - Test keyboard navigation

2. Edge cases:

   - All options disabled
   - No options provided
   - Invalid structured data
   - WebSocket disconnect during selection

3. Update component documentation:
   - Add JSDoc comments
   - Document props and types
   - Add usage examples

## Acceptance Criteria

### Functional Criteria

✅ User can see interactive buttons when AI sends confirmation options
✅ User can select option by clicking button
✅ Selection is visually confirmed with checkmark or disabled state
✅ Selected option is sent back to AI through WebSocket
✅ Selection persists in chat history
✅ Disabled options show tooltip explaining why they're unavailable
✅ Task list allows multiple selection with visible selected count
✅ Confirmation shows selected items before final submission

### Technical Criteria

✅ No TypeScript errors
✅ Zero breaking changes to existing message rendering
✅ All components use existing `@components/ui` components
✅ Components are keyboard accessible
✅ Mobile responsive (tested on 320px+ width)
✅ Message rendering performance < 16ms
✅ Properly handles missing/malformed structured data

### UX Criteria

✅ Visual feedback on hover and click
✅ Clear disabled state with explanatory text
✅ Smooth transitions and animations
✅ Consistent with existing chat UI design
✅ Obvious "call to action" buttons
✅ Selected state clearly distinguishable

## Risks & Considerations

### Potential Challenges

1. **Backend Message Format**

   - **Risk**: Backend may not currently support structured_data field
   - **Mitigation**: Field is optional, graceful degradation to text-only
   - **Alternative**: Start with frontend-only demo using mock data

2. **WebSocket Message Size**

   - **Risk**: Large task lists could exceed reasonable message size
   - **Mitigation**: Implement pagination for > 20 items
   - **Alternative**: Lazy load task details on expansion

3. **Selection State Persistence**

   - **Risk**: User refreshes page, loses selection state
   - **Mitigation**: Selection already sent to backend, shown in history
   - **Alternative**: Store in localStorage temporarily

4. **Mobile UX**
   - **Risk**: Button groups may be cramped on small screens
   - **Mitigation**: Stack buttons vertically on mobile
   - **Alternative**: Use bottom sheet for options

### Impact on Existing Functionality

- **Minimal Impact**: All changes are additive (optional fields)
- **Message Rendering**: New component only renders when structured_data exists
- **WebSocket**: Uses existing message sending infrastructure
- **Type Safety**: Enhanced types are backward compatible

### Alternative Approaches Considered

1. **Custom Protocol**: Create separate WebSocket channel for interactions

   - Rejected: Adds complexity, unnecessary for this use case

2. **Inline Text Parsing**: Parse text for patterns like "a) Option 1"

   - Rejected: Fragile, language-dependent, error-prone

3. **Modal Dialogs**: Show options in separate modal

   - Rejected: Breaks chat flow, less conversational

4. **Separate Action Panel**: Show options outside chat
   - Rejected: Disconnects context from conversation

### Future Enhancements

- Form input support (text fields, dropdowns)
- Multi-step workflows (wizard-style)
- Inline editing of selected options
- Rich media in options (images, charts)
- Analytics dashboard for interaction patterns
- A/B testing framework for option presentation

## Dependencies

### External Packages

None - uses existing project dependencies:

- `@components/ui/*` (Shadcn UI components)
- `lucide-react` (icons)
- `react-use-websocket` (WebSocket handling)
- Tailwind CSS (styling)

### Internal Dependencies

- `app/ai-chat/types.ts` - Type definitions
- `app/ai-chat/hooks/use-chat-ai-logic.ts` - WebSocket logic
- `app/_components/ui/*` - Base UI components

## Timeline Estimate

- **Phase 1 (Types)**: 2 hours
- **Phase 2 (Components)**: 4 hours
- **Phase 3 (Integration)**: 3 hours
- **Phase 4 (Styling)**: 2 hours
- **Phase 5 (Testing)**: 2 hours

**Total**: ~13 hours (1.5-2 days)
