# Request Status Workflow System - Frontend Implementation

## User Story

As a user, I want each request to move through a defined 7-stage workflow, so that I can clearly track the progress and current state of all my requests.

## Overview

Implement the frontend for a comprehensive 7-stage request status workflow system. This includes UI components, state management, client-side validation, and integration with backend APIs.

## Acceptance Criteria

- ✅ 7 statuses displayed with proper colors and labels
- ✅ Status transitions validated on client side before API call
- ✅ Only allowed status transitions shown to users based on their role
- ✅ Status changes update live in UI using optimistic updates
- ✅ Status history can be viewed in a timeline/list format
- ✅ Loading and error states handled gracefully
- ✅ Status badges use consistent styling throughout the app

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

## Technical Approach (Frontend)

### Frontend Files to Create

```
app/_types/
└── request-workflow.ts            # Status types and workflow type definitions

app/_constants/
└── request-workflow.ts            # Status constants, labels, colors, transition rules

app/_lib/
└── request-workflow-validator.ts  # Client-side validation logic for transitions

app/(pages)/(dashboard)/overview/
├── _hooks/
│   ├── use-update-request-status.ts  # Mutation hook for status updates
│   └── use-request-status-history.ts # Query hook to fetch status history
└── _components/
    ├── request-status-badge.tsx     # Status badge component
    ├── request-status-dropdown.tsx  # Status change dropdown
    └── request-status-history.tsx   # Status history timeline component
```

### Files to Modify

```
app/_types/task-and-request.ts     # Extend with status workflow types
app/_constants/task-and-request.tsx # Add status constants
app/_services/endpoints/requests.ts # Add status-related endpoints
app/_services/query-keys.ts        # Add status history query keys
```

### Backend API Endpoints (Provided by Backend Team)

The frontend will consume these API endpoints:

```
PATCH /api/requests/[id]/status
- Body: { status: RequestStatus, reason?: string }
- Response: Updated request object

GET /api/requests/[id]/status-history
- Response: Array of status change records with timestamps and users
```

## Frontend Implementation Steps

### Step 1: Define Status Types and Constants

1. **Create `app/_types/request-workflow.ts`:**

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

   export type StatusHistoryItem = {
     id: string;
     requestId: string;
     fromStatus: RequestStatus | null;
     toStatus: RequestStatus;
     changedBy: {
       id: string;
       name: string;
       avatar?: string;
     };
     changedBySystem: boolean;
     reason?: string;
     createdAt: string;
   };
   ```

2. **Create `app/_constants/request-workflow.ts`:**

   ```typescript
   import type {
     RequestStatus,
     StatusTransition,
   } from "@/_types/request-workflow";

   export const REQUEST_STATUSES = {
     DRAFT: "draft",
     TODO: "to-do",
     IN_PROGRESS: "in-progress",
     PENDING: "pending",
     IN_REVIEW: "in-review",
     DONE: "done",
     CANCELLED: "cancelled",
   } as const;

   export const STATUS_LABELS: Record<RequestStatus, string> = {
     draft: "Draft",
     "to-do": "To-do",
     "in-progress": "In Progress",
     pending: "Pending",
     "in-review": "In Review",
     done: "Done",
     cancelled: "Cancelled",
   };

   export const STATUS_COLORS: Record<RequestStatus, string> = {
     draft: "gray",
     "to-do": "blue",
     "in-progress": "yellow",
     pending: "orange",
     "in-review": "purple",
     done: "green",
     cancelled: "red",
   };

   export const STATUS_ICONS: Record<RequestStatus, string> = {
     draft: "FileText",
     "to-do": "ListTodo",
     "in-progress": "RefreshCw",
     pending: "Clock",
     "in-review": "Eye",
     done: "CheckCircle",
     cancelled: "XCircle",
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
   ];
   ```

3. **Update `app/_types/task-and-request.ts`:**
   - Import `RequestStatus` type
   - Add `status` field to Request type
   - Add `statusUpdatedAt` and `statusUpdatedBy` fields

### Step 2: Create Client-Side Workflow Validator

**Create `app/_lib/request-workflow-validator.ts`:**

```typescript
import { RequestStatus, StatusTransition } from "@/_types/request-workflow";
import { ALLOWED_TRANSITIONS } from "@/_constants/request-workflow";

export function canTransition(
  from: RequestStatus,
  to: RequestStatus,
  userRole: "user" | "admin" | "system"
): boolean {
  // System/admin can do any transition
  if (userRole === "system") return true;

  // Check if transition is in allowed list
  const transition = ALLOWED_TRANSITIONS.find(
    (t) => t.from === from && t.to === to
  );

  if (!transition) return false;

  // Check role requirement
  if (transition.requiredRole && transition.requiredRole !== userRole) {
    return false;
  }

  return true;
}

export function getValidTransitions(
  currentStatus: RequestStatus,
  userRole: "user" | "admin" | "system"
): RequestStatus[] {
  if (userRole === "system") {
    // System can transition to any status
    return Object.values(REQUEST_STATUSES);
  }

  return ALLOWED_TRANSITIONS.filter(
    (t) =>
      t.from === currentStatus &&
      (!t.requiredRole || t.requiredRole === userRole)
  ).map((t) => t.to);
}

export function requiresReason(
  from: RequestStatus,
  to: RequestStatus
): boolean {
  const transition = ALLOWED_TRANSITIONS.find(
    (t) => t.from === from && t.to === to
  );
  return transition?.requiresReason ?? false;
}
```

### Step 3: Update Service Configuration

1. **Update `app/_services/endpoints/requests.ts`:**

   ```typescript
   export const requestsEndpoints = {
     // ... existing endpoints
     updateStatus: (id: string) => `/api/requests/${id}/status`,
     statusHistory: (id: string) => `/api/requests/${id}/status-history`,
   };
   ```

2. **Update `app/_services/query-keys.ts`:**
   ```typescript
   export const queryKeys = {
     requests: {
       // ... existing keys
       statusHistory: (id: string) =>
         [...queryKeys.requests.detail(id), "history"] as const,
     },
   } as const;
   ```

### Step 4: Create React Query Hooks

1. **Create `app/(pages)/(dashboard)/overview/_hooks/use-update-request-status.ts`:**

   ```typescript
   import { useMutation, useQueryClient } from "@tanstack/react-query";
   import { apiClient } from "@/_services/axios";
   import { requestsEndpoints } from "@/_services/endpoints";
   import { queryKeys } from "@/_services/query-keys";
   import { toast } from "@components/ui/sonner";
   import type { RequestStatus } from "@/_types/request-workflow";

   type UpdateStatusParams = {
     requestId: string;
     newStatus: RequestStatus;
     reason?: string;
   };

   export function useUpdateRequestStatus() {
     const queryClient = useQueryClient();

     return useMutation({
       mutationFn: async ({
         requestId,
         newStatus,
         reason,
       }: UpdateStatusParams) => {
         const { data } = await apiClient.patch(
           requestsEndpoints.updateStatus(requestId),
           { status: newStatus, reason }
         );
         return data;
       },
       onMutate: async ({ requestId, newStatus }) => {
         // Cancel outgoing refetches
         await queryClient.cancelQueries({
           queryKey: queryKeys.requests.detail(requestId),
         });

         // Snapshot previous value
         const previousRequest = queryClient.getQueryData(
           queryKeys.requests.detail(requestId)
         );

         // Optimistically update
         queryClient.setQueryData(
           queryKeys.requests.detail(requestId),
           (old: any) => ({
             ...old,
             status: newStatus,
             statusUpdatedAt: new Date().toISOString(),
           })
         );

         return { previousRequest };
       },
       onError: (err, variables, context) => {
         // Rollback on error
         if (context?.previousRequest) {
           queryClient.setQueryData(
             queryKeys.requests.detail(variables.requestId),
             context.previousRequest
           );
         }
         toast.error("Failed to update status");
       },
       onSuccess: (data, variables) => {
         toast.success("Status updated successfully");
         // Invalidate related queries
         queryClient.invalidateQueries({
           queryKey: queryKeys.requests.lists(),
         });
         queryClient.invalidateQueries({
           queryKey: queryKeys.requests.statusHistory(variables.requestId),
         });
       },
     });
   }
   ```

2. **Create `app/(pages)/(dashboard)/overview/_hooks/use-request-status-history.ts`:**

   ```typescript
   import { useQuery } from "@tanstack/react-query";
   import { apiClient } from "@/_services/axios";
   import { requestsEndpoints } from "@/_services/endpoints";
   import { queryKeys } from "@/_services/query-keys";
   import type { StatusHistoryItem } from "@/_types/request-workflow";

   export function useRequestStatusHistory(requestId: string) {
     return useQuery({
       queryKey: queryKeys.requests.statusHistory(requestId),
       queryFn: async (): Promise<StatusHistoryItem[]> => {
         const { data } = await apiClient.get(
           requestsEndpoints.statusHistory(requestId)
         );
         return data;
       },
       staleTime: 1 * 60 * 1000, // 1 minute
       gcTime: 5 * 60 * 1000, // 5 minutes
     });
   }
   ```

### Step 5: Create UI Components

1. **Create `app/(pages)/(dashboard)/overview/_components/request-status-badge.tsx`:**

   ```typescript
   import { Badge } from "@components/ui/badge";
   import { STATUS_LABELS, STATUS_COLORS } from "@/_constants/request-workflow";
   import type { RequestStatus } from "@/_types/request-workflow";
   import { cn } from "@/_lib/utils";

   type Props = {
     status: RequestStatus;
     className?: string;
   };

   const variantMap: Record<string, any> = {
     gray: "secondary",
     blue: "default",
     yellow: "warning",
     orange: "warning",
     purple: "default",
     green: "success",
     red: "destructive",
   };

   export function RequestStatusBadge({ status, className }: Props) {
     const color = STATUS_COLORS[status];
     const label = STATUS_LABELS[status];
     const variant = variantMap[color];

     return (
       <Badge variant={variant} className={cn("capitalize", className)}>
         {label}
       </Badge>
     );
   }
   ```

2. **Create `app/(pages)/(dashboard)/overview/_components/request-status-dropdown.tsx`:**

   ```typescript
   import {
     Select,
     SelectContent,
     SelectItem,
     SelectTrigger,
     SelectValue,
   } from "@components/ui/select";
   import {
     Dialog,
     DialogContent,
     DialogHeader,
     DialogTitle,
   } from "@components/ui/dialog";
   import { Textarea } from "@components/ui/textarea";
   import { Button } from "@components/ui/button";
   import { useState } from "react";
   import {
     getValidTransitions,
     requiresReason,
   } from "@/_lib/request-workflow-validator";
   import { STATUS_LABELS } from "@/_constants/request-workflow";
   import { useUpdateRequestStatus } from "../_hooks/use-update-request-status";
   import type { RequestStatus } from "@/_types/request-workflow";

   type Props = {
     requestId: string;
     currentStatus: RequestStatus;
     userRole: "user" | "admin" | "system";
   };

   export function RequestStatusDropdown({
     requestId,
     currentStatus,
     userRole,
   }: Props) {
     const [selectedStatus, setSelectedStatus] = useState<RequestStatus | null>(
       null
     );
     const [reason, setReason] = useState("");
     const [showReasonDialog, setShowReasonDialog] = useState(false);

     const updateStatus = useUpdateRequestStatus();
     const validTransitions = getValidTransitions(currentStatus, userRole);

     const handleStatusChange = (newStatus: RequestStatus) => {
       if (requiresReason(currentStatus, newStatus)) {
         setSelectedStatus(newStatus);
         setShowReasonDialog(true);
       } else {
         updateStatus.mutate({ requestId, newStatus });
       }
     };

     const handleReasonSubmit = () => {
       if (selectedStatus && reason.trim()) {
         updateStatus.mutate({
           requestId,
           newStatus: selectedStatus,
           reason: reason.trim(),
         });
         setShowReasonDialog(false);
         setReason("");
         setSelectedStatus(null);
       }
     };

     return (
       <>
         <Select value={currentStatus} onValueChange={handleStatusChange}>
           <SelectTrigger className="w-[180px]">
             <SelectValue />
           </SelectTrigger>
           <SelectContent>
             <SelectItem value={currentStatus} disabled>
               {STATUS_LABELS[currentStatus]}
             </SelectItem>
             {validTransitions.map((status) => (
               <SelectItem key={status} value={status}>
                 {STATUS_LABELS[status]}
               </SelectItem>
             ))}
           </SelectContent>
         </Select>

         <Dialog open={showReasonDialog} onOpenChange={setShowReasonDialog}>
           <DialogContent>
             <DialogHeader>
               <DialogTitle>Reason for Status Change</DialogTitle>
             </DialogHeader>
             <Textarea
               placeholder="Please provide a reason for this status change..."
               value={reason}
               onChange={(e) => setReason(e.target.value)}
               rows={4}
             />
             <div className="flex justify-end gap-2">
               <Button
                 variant="outline"
                 onClick={() => setShowReasonDialog(false)}
               >
                 Cancel
               </Button>
               <Button
                 onClick={handleReasonSubmit}
                 disabled={!reason.trim() || updateStatus.isPending}
               >
                 {updateStatus.isPending ? "Updating..." : "Update Status"}
               </Button>
             </div>
           </DialogContent>
         </Dialog>
       </>
     );
   }
   ```

3. **Create `app/(pages)/(dashboard)/overview/_components/request-status-history.tsx`:**

   ```typescript
   import { useRequestStatusHistory } from "../_hooks/use-request-status-history";
   import {
     Card,
     CardContent,
     CardHeader,
     CardTitle,
   } from "@components/ui/card";
   import { Avatar, AvatarFallback, AvatarImage } from "@components/ui/avatar";
   import { Skeleton } from "@components/ui/skeleton";
   import { RequestStatusBadge } from "./request-status-badge";
   import { formatDate } from "@/_utils/formatDate";
   import { ArrowRight } from "lucide-react";

   type Props = {
     requestId: string;
   };

   export function RequestStatusHistory({ requestId }: Props) {
     const { data: history, isLoading } = useRequestStatusHistory(requestId);

     if (isLoading) {
       return (
         <Card>
           <CardHeader>
             <CardTitle>Status History</CardTitle>
           </CardHeader>
           <CardContent>
             <div className="space-y-4">
               {[1, 2, 3].map((i) => (
                 <Skeleton key={i} className="h-16 w-full" />
               ))}
             </div>
           </CardContent>
         </Card>
       );
     }

     if (!history || history.length === 0) {
       return (
         <Card>
           <CardHeader>
             <CardTitle>Status History</CardTitle>
           </CardHeader>
           <CardContent>
             <p className="text-sm text-muted-foreground">
               No status changes yet
             </p>
           </CardContent>
         </Card>
       );
     }

     return (
       <Card>
         <CardHeader>
           <CardTitle>Status History</CardTitle>
         </CardHeader>
         <CardContent>
           <div className="space-y-4">
             {history.map((item) => (
               <div
                 key={item.id}
                 className="flex items-start gap-4 pb-4 border-b last:border-0"
               >
                 <Avatar className="h-8 w-8">
                   <AvatarImage src={item.changedBy.avatar} />
                   <AvatarFallback>{item.changedBy.name[0]}</AvatarFallback>
                 </Avatar>
                 <div className="flex-1">
                   <div className="flex items-center gap-2 flex-wrap">
                     {item.fromStatus && (
                       <>
                         <RequestStatusBadge status={item.fromStatus} />
                         <ArrowRight className="h-4 w-4 text-muted-foreground" />
                       </>
                     )}
                     <RequestStatusBadge status={item.toStatus} />
                   </div>
                   <p className="text-sm text-muted-foreground mt-1">
                     by {item.changedBy.name}
                     {item.changedBySystem && " (System)"}
                   </p>
                   {item.reason && (
                     <p className="text-sm mt-1">{item.reason}</p>
                   )}
                   <p className="text-xs text-muted-foreground mt-1">
                     {formatDate(item.createdAt)}
                   </p>
                 </div>
               </div>
             ))}
           </div>
         </CardContent>
       </Card>
     );
   }
   ```

### Step 6: Integration & Testing

1. **Component Integration:**

   - Import and use `RequestStatusBadge` in request list/card views
   - Add `RequestStatusDropdown` to request detail pages (where status changes are allowed)
   - Add `RequestStatusHistory` to request detail pages

2. **Client-Side Testing:**

   - Test status badge rendering with all status values
   - Test status dropdown shows only valid transitions
   - Test reason dialog appears when required
   - Test optimistic updates work correctly
   - Test rollback on error works
   - Test status history displays correctly
   - Test loading and error states

3. **Browser Testing:**
   - Test in Chrome/Edge, Firefox, Safari
   - Test responsive design on mobile devices
   - Test accessibility (keyboard navigation, screen readers)

## Usage Examples

### Using Status Badge Component

```typescript
import { RequestStatusBadge } from "./_components/request-status-badge";

// In a request card or list item
<RequestStatusBadge status={request.status} />;
```

### Using Status Dropdown Component

```typescript
import { RequestStatusDropdown } from "./_components/request-status-dropdown";

// In a request detail page (for users with update permissions)
<RequestStatusDropdown
  requestId={request.id}
  currentStatus={request.status}
  userRole={currentUser.role}
/>;
```

### Using Status History Component

```typescript
import { RequestStatusHistory } from "./_components/request-status-history";

// In a request detail page sidebar or tab
<RequestStatusHistory requestId={request.id} />;
```

### Programmatic Status Updates

```typescript
import { useUpdateRequestStatus } from "./_hooks/use-update-request-status";

function MyComponent() {
  const updateStatus = useUpdateRequestStatus();

  const handleApprove = () => {
    updateStatus.mutate({
      requestId: "123",
      newStatus: "to-do",
      reason: "User approved via chat",
    });
  };

  const handleComplete = () => {
    updateStatus.mutate({
      requestId: "123",
      newStatus: "done",
      reason: "User accepted changes",
    });
  };

  return (
    <>
      <Button onClick={handleApprove} disabled={updateStatus.isPending}>
        Approve
      </Button>
      <Button onClick={handleComplete} disabled={updateStatus.isPending}>
        Mark as Done
      </Button>
    </>
  );
}
```

## Frontend Testing Checklist

### Type Definitions & Constants

- [ ] All 7 statuses defined in `RequestStatus` type
- [ ] Status labels map created with correct labels
- [ ] Status colors map created with correct colors
- [ ] Status icons map created
- [ ] Transition rules defined in constants
- [ ] `StatusHistoryItem` type properly defined

### Client-Side Validation

- [ ] `canTransition()` function validates transitions correctly
- [ ] `getValidTransitions()` returns only valid next statuses
- [ ] `requiresReason()` correctly identifies transitions requiring reasons
- [ ] Validation respects user roles (user vs admin)

### React Query Hooks

- [ ] `useUpdateRequestStatus` hook implemented
- [ ] Optimistic updates work correctly
- [ ] Rollback works on failed transitions
- [ ] Query invalidation works correctly after success
- [ ] Toast notifications appear on success/error
- [ ] `useRequestStatusHistory` hook fetches history correctly
- [ ] Status history data cached appropriately

### UI Components

- [ ] `RequestStatusBadge` renders all statuses with correct colors
- [ ] `RequestStatusBadge` uses correct Badge variants
- [ ] `RequestStatusDropdown` shows only valid transitions
- [ ] `RequestStatusDropdown` disables current status option
- [ ] Reason dialog appears when required
- [ ] Reason dialog has proper validation (non-empty)
- [ ] `RequestStatusHistory` displays timeline correctly
- [ ] Status history shows from/to status with arrow
- [ ] Status history displays user info and avatars
- [ ] Status history shows timestamps properly formatted
- [ ] Loading states show skeletons correctly
- [ ] Empty states display appropriate messages

### Integration & UX

- [ ] Status badge integrated in request list/cards
- [ ] Status dropdown integrated in request detail pages
- [ ] Status history integrated in request detail pages
- [ ] Permissions checked before showing dropdown
- [ ] UI updates immediately with optimistic updates
- [ ] Error states handled gracefully with user feedback

### Browser & Device Testing

- [ ] Works in Chrome/Edge (latest)
- [ ] Works in Firefox (latest)
- [ ] Works in Safari (latest)
- [ ] Responsive on mobile devices (iOS/Android)
- [ ] Dropdown works properly on touch devices
- [ ] Dialog interactions work on mobile

### Accessibility Testing

- [ ] Keyboard navigation works for dropdown
- [ ] Keyboard navigation works for dialog
- [ ] Focus management in dialog is correct
- [ ] Screen reader announces status changes
- [ ] Color contrast meets WCAG standards
- [ ] ARIA labels present where needed

## UI/UX Considerations

### Status Badge Design

- Use consistent Badge component variants from `@components/ui/badge`
- Status badges should be easily distinguishable by color
- Consider adding icons next to labels for better recognition
- Ensure color contrast meets accessibility standards

### Status Dropdown Design

- Only show valid transitions based on current status and user role
- Disable current status in dropdown
- Show clear visual feedback during status updates
- Display loading state in button when updating

### Status History Design

- Display as vertical timeline for chronological clarity
- Show from → to status transitions clearly
- Include user avatar and name for each change
- Display timestamps in relative format (e.g., "2 hours ago")
- Highlight system-initiated changes differently
- Show reasons when provided

### Error Handling

- Display toast notifications for errors
- Provide helpful error messages for invalid transitions
- Allow users to retry failed operations
- Rollback optimistic updates on failure

### Loading States

- Use skeleton loaders for status history
- Show loading indicator in status update button
- Disable interactions during updates

## Backend API Contract

**Note:** These endpoints should be implemented by the backend team. Frontend will consume them.

### Update Request Status

```
PATCH /api/requests/[id]/status

Request Body:
{
  "status": "to-do" | "in-progress" | "pending" | "in-review" | "done" | "cancelled",
  "reason": "optional reason string"
}

Success Response (200):
{
  "id": "request-id",
  "status": "to-do",
  "statusUpdatedAt": "2024-01-15T10:30:00Z",
  "statusUpdatedBy": { "id": "user-id", "name": "User Name" },
  ...other request fields
}

Error Response (400):
{
  "error": "Invalid status transition",
  "message": "Cannot transition from 'done' to 'in-progress'"
}

Error Response (403):
{
  "error": "Permission denied",
  "message": "You don't have permission to change this status"
}
```

### Get Status History

```
GET /api/requests/[id]/status-history

Success Response (200):
[
  {
    "id": "history-1",
    "requestId": "request-id",
    "fromStatus": "draft",
    "toStatus": "to-do",
    "changedBy": {
      "id": "user-id",
      "name": "User Name",
      "avatar": "https://..."
    },
    "changedBySystem": false,
    "reason": "User approved via chat",
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

## Dependencies on Other Tasks

**Frontend Dependencies:**

- None (foundational for other Epic 2 frontend tasks)

**Backend Dependencies:**

- Backend team needs to implement the two API endpoints above
- Database schema must support status and status_history tables

## Blocks Other Frontend Tasks

- Epic 2 - User Story 2.2 (Status Cards) needs status badge component
- Epic 2 - User Story 2.3 (AI Request Creation) uses status types
- Epic 2 - User Story 2.4 (Table/Kanban) displays status badges
- Epic 2 - User Story 2.5 (Editing Rules) depends on status validation

## Estimated Complexity

**Medium-High** (Frontend)

- Multiple TypeScript types and constants to define
- Client-side validation logic
- 3 React components to create
- 2 React Query hooks with optimistic updates
- Integration with existing request views
- Comprehensive testing needed

## Future Frontend Enhancements (Not in Scope)

- Visual workflow diagram component showing all possible transitions
- Drag-and-drop status changes in kanban view
- Bulk status updates for multiple requests
- Status change animations and transitions
- Customizable status colors per user preference
- Status change confirmation dialogs for destructive actions
- Status change keyboard shortcuts
