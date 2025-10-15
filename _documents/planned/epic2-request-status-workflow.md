# Request Status Workflow System

## User Story

As a user, I want each request to move through a defined 7-stage workflow, so that I can clearly track the progress and current state of all my requests.

## Overview

Implement a comprehensive 7-stage request status workflow system with defined transitions, validation rules, and audit tracking. The system ensures requests move through stages in a controlled manner with bi-directional transitions where appropriate.

## Acceptance Criteria

- ✅ 7 statuses defined: Draft, To-do, In Progress, Pending, In Review, Done, Cancelled
- ✅ Status transitions follow defined workflow rules
- ✅ Bi-directional transitions are allowed where appropriate
- ✅ Users only have allowed transitions based on defined rules
- ✅ Status changes are updated live in UI without page refresh
- ✅ No limitation for system (Django admin) to transit status
- ✅ Status history tracked for audit purposes

## Status Workflow Definition

### 7 Statuses

1. **Draft** - Request created but not yet approved
2. **To-do** - Request approved and waiting to be started
3. **In Progress** - Team actively working on request
4. **Pending** - Waiting for user input or clarification
5. **In Review** - Completed and awaiting user review/approval
6. **Done** - Request completed and accepted
7. **Cancelled** - Request cancelled (can occur at any stage)

### Transition Rules

```
Draft → To-do (user approves via chat)
To-do → In Progress (admin/system starts work)
In Progress → Pending (needs user input)
In Progress → In Review (work completed, needs review)
Pending → In Progress (user provides info)
In Review → Done (user accepts)
In Review → In Progress (user requests changes)
Any Status → Cancelled (cancellation request via admin)
```

## Technical Approach

### Files to Create

```
app/_types/
└── request-workflow.ts            # Status types and workflow definitions

app/_constants/
└── request-workflow.ts            # Status constants and transition rules

app/_lib/
└── request-workflow-validator.ts  # Validation logic for transitions

app/api/requests/
├── [id]/
│   └── status/
│       └── route.ts               # Status transition API endpoint
└── status-history/
    └── route.ts                   # Status history API endpoint

app/(pages)/(dashboard)/overview/
└── _hooks/
    ├── use-update-request-status.ts  # Mutation hook for status updates
    └── use-request-status-history.ts # Hook to fetch status history
```

### Files to Modify

```
app/_types/task-and-request.ts     # Extend with status workflow types
app/_constants/task-and-request.tsx # Add status constants
```

### Database Changes

```sql
-- Add status workflow fields to requests table
ALTER TABLE requests ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'draft';
ALTER TABLE requests ADD COLUMN IF NOT EXISTS status_updated_at TIMESTAMP;
ALTER TABLE requests ADD COLUMN IF NOT EXISTS status_updated_by INTEGER;

-- Create status history table for audit trail
CREATE TABLE IF NOT EXISTS request_status_history (
  id SERIAL PRIMARY KEY,
  request_id INTEGER REFERENCES requests(id) ON DELETE CASCADE,
  from_status VARCHAR(20),
  to_status VARCHAR(20) NOT NULL,
  changed_by INTEGER,
  changed_by_system BOOLEAN DEFAULT FALSE,
  reason TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_requests_status ON requests(status);
CREATE INDEX IF NOT EXISTS idx_requests_status_updated ON requests(status_updated_at);
CREATE INDEX IF NOT EXISTS idx_status_history_request ON request_status_history(request_id);
CREATE INDEX IF NOT EXISTS idx_status_history_created ON request_status_history(created_at DESC);
```

## Implementation Steps

### Step 1: Define Status Types and Constants

1. Create `app/_types/request-workflow.ts`:

   ```typescript
   export type RequestStatus =
     | "draft"
     | "to-do"
     | "in-progress"
     | "pending"
     | "in-review"
     | "done"
     | "cancelled";

   export type StatusTransition = {
     from: RequestStatus;
     to: RequestStatus;
     requiredRole?: "user" | "admin" | "system";
     requiresReason?: boolean;
   };
   ```

2. Create `app/_constants/request-workflow.ts`:

   ```typescript
   export const REQUEST_STATUSES = {
     DRAFT: "draft",
     TODO: "to-do",
     IN_PROGRESS: "in-progress",
     PENDING: "pending",
     IN_REVIEW: "in-review",
     DONE: "done",
     CANCELLED: "cancelled",
   } as const;

   export const STATUS_LABELS = {
     draft: "Draft",
     "to-do": "To-do",
     "in-progress": "In Progress",
     pending: "Pending",
     "in-review": "In Review",
     done: "Done",
     cancelled: "Cancelled",
   };

   export const STATUS_COLORS = {
     draft: "gray",
     "to-do": "blue",
     "in-progress": "yellow",
     pending: "orange",
     "in-review": "purple",
     done: "green",
     cancelled: "red",
   };

   export const ALLOWED_TRANSITIONS: StatusTransition[] = [
     { from: "draft", to: "to-do", requiredRole: "user" },
     { from: "to-do", to: "in-progress", requiredRole: "admin" },
     { from: "in-progress", to: "pending", requiredRole: "admin" },
     { from: "in-progress", to: "in-review", requiredRole: "admin" },
     { from: "pending", to: "in-progress", requiredRole: "admin" },
     { from: "in-review", to: "done", requiredRole: "user" },
     {
       from: "in-review",
       to: "in-progress",
       requiredRole: "user",
       requiresReason: true,
     },
     // Cancellation can happen from any status (admin only)
   ];
   ```

### Step 2: Create Workflow Validator

1. Create `app/_lib/request-workflow-validator.ts`
2. Implement validation functions:
   - `canTransition(from, to, role)` - Check if transition is allowed
   - `getValidTransitions(currentStatus, role)` - Get all valid next statuses
   - `requiresReason(from, to)` - Check if reason is required
3. Export validation utilities

### Step 3: Database Schema Updates

1. Create migration file for status fields
2. Create migration file for status_history table
3. Create indexes for performance
4. Run migrations in development
5. Test rollback procedures

### Step 4: Create Status Transition API

1. Create `app/api/requests/[id]/status/route.ts`
2. Implement PATCH endpoint:
   - Validate user permissions
   - Validate transition is allowed
   - Update request status
   - Create status history entry
   - Return updated request
3. Add error handling for invalid transitions
4. Add system override for admin users

### Step 5: Create Status History API

1. Create `app/api/requests/status-history/route.ts`
2. Implement GET endpoint to fetch history for a request
3. Return chronological list of status changes
4. Include user info, timestamps, reasons

### Step 6: Create React Query Hooks

1. Create `use-update-request-status.ts`:
   - Use `useMutation` from React Query
   - Optimistic updates
   - Rollback on error
   - Invalidate relevant queries on success
2. Create `use-request-status-history.ts`:
   - Use `useQuery` to fetch status history
   - Cache appropriately

### Step 7: Update Endpoints Configuration

1. Add to `app/_services/endpoints/requests.ts`:

   ```typescript
   export const requestsEndpoints = {
     // ... existing
     updateStatus: (id: string) => `/api/requests/${id}/status`,
     statusHistory: (id: string) => `/api/requests/${id}/status-history`,
   };
   ```

2. Add query keys to `app/_services/query-keys.ts`:
   ```typescript
   requests: {
     // ... existing
     statusHistory: (id: string) => [...queryKeys.requests.detail(id), 'history'] as const,
   }
   ```

### Step 8: Testing

1. Unit tests for workflow validator
2. Unit tests for transition rules
3. API integration tests for status transitions
4. Test invalid transition rejections
5. Test admin override functionality
6. Test status history tracking
7. Test optimistic updates and rollbacks

## Status Transition Examples

### User-Driven Transitions

```typescript
// User approves draft → to-do
updateStatus.mutate({
  requestId: "123",
  newStatus: "to-do",
  reason: "User approved via chat",
});

// User accepts in-review → done
updateStatus.mutate({
  requestId: "123",
  newStatus: "done",
  reason: "User accepted changes",
});
```

### Admin/System Transitions

```typescript
// Admin starts work: to-do → in-progress
updateStatus.mutate({
  requestId: "123",
  newStatus: "in-progress",
  reason: "Team member assigned and starting work",
});

// Admin completes work: in-progress → in-review
updateStatus.mutate({
  requestId: "123",
  newStatus: "in-review",
  reason: "Work completed, ready for review",
});
```

## Testing Checklist

- [ ] All 7 statuses defined in constants
- [ ] Transition rules defined and exported
- [ ] Workflow validator functions work correctly
- [ ] Database migrations run successfully
- [ ] Status history table created with indexes
- [ ] API endpoint validates transitions correctly
- [ ] API endpoint rejects invalid transitions
- [ ] API endpoint allows admin override
- [ ] Status history is recorded for each transition
- [ ] React Query hooks work with optimistic updates
- [ ] Rollback works on failed transitions
- [ ] Query invalidation works correctly
- [ ] Unit tests pass for validator
- [ ] Integration tests pass for API
- [ ] Status colors render correctly in UI

## Design Considerations

- Status badges should use consistent colors
- Status transitions should be clear to users
- Error messages for invalid transitions should be helpful
- Admin panel needs easy status management
- Consider visual workflow diagram in UI (future enhancement)

## Dependencies on Other Tasks

- None (foundational for other Epic 2 tasks)

## Blocks Other Tasks

- Epic 2 - User Story 2.2 (Status Cards) needs these statuses
- Epic 2 - User Story 2.3 (AI Request Creation) uses workflow
- Epic 2 - User Story 2.4 (Table/Kanban) displays statuses
- Epic 2 - User Story 2.5 (Editing Rules) depends on status

## Estimated Complexity

**High** - Core system that affects many features, requires careful validation logic and database design, plus comprehensive testing.

## Future Enhancements (Not in Scope)

- Visual workflow designer
- Custom workflows per project type
- Automated transitions based on triggers
- SLA tracking per status
- Parallel approval workflows
- Sub-statuses for more granularity
