# Table & Kanban Views for Request Tracking

## User Story

As a user, I want to view and manage my requests in both table and kanban board formats, so that I can organize and track my work in the way that best suits my workflow.

## Overview

Implement comprehensive table and kanban board views for displaying requests. Both views should show the same data with live updates, support sorting/filtering, and provide drag-and-drop functionality in the kanban view for status changes.

## Acceptance Criteria

- ✅ Requests displayed in both Table and Kanban views
- ✅ Display fields: Title, Priority, Type, Status, Created Date, Last Update, Rough Estimation (credits), Deadline
- ✅ Both views fully synced with live backend updates (no manual refresh)
- ✅ Default sorting: Last Updated (newest first)
- ✅ New or updated requests reflected instantly without page refresh
- ✅ Drag-and-drop in Kanban updates request status
- ✅ View toggle between Table and Kanban
- ✅ Filtering and search functionality
- ✅ Pagination for table view
- ✅ Responsive design on all devices

## Technical Approach

### Files to Create

```
app/(pages)/(dashboard)/overview/
├── components/
│   ├── request-views/
│   │   ├── view-toggle.tsx               # Switch between table/kanban
│   │   ├── request-table-view.tsx        # Table implementation
│   │   ├── request-kanban-view.tsx       # Kanban implementation
│   │   ├── request-filters-toolbar.tsx   # Filtering options
│   │   ├── request-search.tsx            # Search functionality
│   │   └── request-row-actions.tsx       # Action menu for each request
│   ├── table/
│   │   ├── request-columns.tsx           # Column definitions
│   │   └── request-table-cells.tsx       # Custom cell renderers
│   └── kanban/
│       ├── kanban-column.tsx             # Column component per status
│       ├── kanban-card.tsx               # Request card component
│       └── kanban-card-actions.tsx       # Card action menu
├── _hooks/
│   ├── use-get-requests.ts               # Fetch requests with filters
│   ├── use-requests-realtime.ts          # Real-time updates
│   ├── use-request-filters.ts            # Filter state management
│   └── use-drag-drop-status.ts           # Drag-and-drop handler
└── _types.ts                             # Add view-related types
```

### Existing Components to Use

```
app/_components/data-table/              # Use existing DataTable component
app/_components/kanban-board/            # Use existing KanbanBoard component
app/_components/ui/                      # shadcn/ui components
```

## Implementation Steps

### Step 1: Create Request List Hook

1. Create `_hooks/use-get-requests.ts`
2. Use React Query with `useQuery`
3. Support parameters:
   - Filters (status, priority, type)
   - Search query
   - Sorting (field, direction)
   - Pagination (page, pageSize)
4. Query key should include all parameters
5. Implement stale time and cache configuration
6. Add real-time updates with polling or SSE

### Step 2: Create API Endpoint for Requests List

1. Create or enhance `app/api/requests/route.ts`
2. Implement GET handler with:
   - Query parameter parsing
   - Filtering logic
   - Search functionality (title, description)
   - Sorting
   - Pagination
3. Return paginated results with metadata:
   ```typescript
   {
     requests: Request[],
     pagination: {
       page: number,
       pageSize: number,
       total: number,
       totalPages: number
     }
   }
   ```

### Step 3: Define Table Columns

1. Create `components/table/request-columns.tsx`
2. Define columns using DataTable pattern:
   ```typescript
   const columns: ColumnDef<Request>[] = [
     {
       accessorKey: "title",
       header: "Title",
       cell: ({ row }) => <TitleCell request={row.original} />,
     },
     {
       accessorKey: "priority",
       header: "Priority",
       cell: ({ row }) => <PriorityBadge priority={row.original.priority} />,
     },
     {
       accessorKey: "type",
       header: "Type",
     },
     {
       accessorKey: "status",
       header: "Status",
       cell: ({ row }) => <StatusBadge status={row.original.status} />,
     },
     {
       accessorKey: "created_at",
       header: "Created Date",
       cell: ({ row }) => formatDate(row.original.created_at),
     },
     {
       accessorKey: "updated_at",
       header: "Last Update",
       cell: ({ row }) => formatDate(row.original.updated_at),
     },
     {
       accessorKey: "rough_estimation",
       header: "Estimation",
       cell: ({ row }) => `${row.original.rough_estimation} credits`,
     },
     {
       accessorKey: "deadline",
       header: "Deadline",
       cell: ({ row }) =>
         row.original.deadline ? formatDate(row.original.deadline) : "-",
     },
     {
       id: "actions",
       cell: ({ row }) => <RequestRowActions request={row.original} />,
     },
   ];
   ```

### Step 4: Implement Table View

1. Create `components/request-views/request-table-view.tsx`
2. Use existing `DataTable` component from `@components/data-table`
3. Pass columns and data from `use-get-requests` hook
4. Add sorting functionality
5. Add pagination
6. Add loading skeleton
7. Add empty state
8. Default sort: `updated_at DESC`

### Step 5: Implement Kanban View

1. Create `components/request-views/request-kanban-view.tsx`
2. Use existing `KanbanBoard` component from `@components/kanban-board`
3. Group requests by status (7 columns)
4. Implement `kanban-column.tsx`:
   - Column header with status name
   - Request count
   - Droppable area
5. Implement `kanban-card.tsx`:
   - Display title, priority, type
   - Show deadline if exists
   - Show credit estimation
   - Draggable
6. Add drag-and-drop functionality

### Step 6: Implement Drag-and-Drop Status Update

1. Create `_hooks/use-drag-drop-status.ts`
2. Handle onDragEnd event from kanban board
3. Extract source and destination status
4. Call `use-update-request-status` mutation
5. Implement optimistic update
6. Show confirmation for significant transitions
7. Rollback on error

### Step 7: Create View Toggle

1. Create `components/request-views/view-toggle.tsx`
2. Use shadcn/ui Tabs or Toggle Group
3. Options: "Table", "Board"
4. Save preference to localStorage or URL state (nuqs)
5. Switch between table and kanban views

### Step 8: Implement Filters Toolbar

1. Create `components/request-views/request-filters-toolbar.tsx`
2. Add filter options:
   - Status (multi-select dropdown)
   - Priority (multi-select)
   - Type (multi-select)
   - Date range (created date or deadline)
3. Use shadcn/ui components (Select, Popover, Calendar)
4. Update filter state in hook
5. Show active filter chips
6. Add "Clear all" button

### Step 9: Implement Search

1. Create `components/request-views/request-search.tsx`
2. Use shadcn/ui Input with search icon
3. Debounced search (500ms)
4. Search in title and description fields
5. Show search results count
6. Clear search button

### Step 10: Create Action Menu

1. Create `components/request-views/request-row-actions.tsx`
2. Use shadcn/ui DropdownMenu
3. Actions:
   - View details (navigate to request detail page)
   - Edit (if status allows - from Epic 2.5)
   - Cancel request (inquiry via chat)
   - Copy link
4. Conditionally show actions based on status
5. Handle action clicks

### Step 11: Implement Real-time Updates

1. Create `_hooks/use-requests-realtime.ts`
2. Options:
   - **Option A**: Polling with refetchInterval
   - **Option B**: Server-Sent Events
3. Implement optimistic updates for mutations
4. Invalidate queries on successful status changes
5. Show toast notifications for updates from others

### Step 12: Add Request Filters Hook

1. Create `_hooks/use-request-filters.ts`
2. Manage filter state:
   ```typescript
   type RequestFilters = {
     status?: RequestStatus[];
     priority?: Priority[];
     type?: RequestType[];
     search?: string;
     dateRange?: { from: Date; to: Date };
     sortBy?: "title" | "created_at" | "updated_at" | "deadline";
     sortOrder?: "asc" | "desc";
   };
   ```
3. Use URL search params (nuqs) for shareable filters
4. Provide actions to update filters

### Step 13: Integrate in Overview Page

1. Open `app/(pages)/(dashboard)/overview/page.tsx`
2. Import view toggle and views
3. Add filters toolbar
4. Add search
5. Conditionally render table or kanban based on view state
6. Place below status cards

### Step 14: Responsive Design

1. Table view:
   - Desktop: All columns visible
   - Tablet: Hide less important columns
   - Mobile: Show condensed card view instead of table
2. Kanban view:
   - Desktop: All columns side-by-side with horizontal scroll
   - Tablet: Fewer columns visible, horizontal scroll
   - Mobile: Vertical stacked columns or single column with filter

### Step 15: Testing

1. Test data fetching with various filters
2. Test sorting in table view
3. Test pagination in table view
4. Test drag-and-drop in kanban view
5. Test status updates via drag-and-drop
6. Test search functionality
7. Test filter combinations
8. Test real-time updates
9. Test view toggle persistence
10. Test responsive behavior

## UI Layout

### Desktop Layout

```
┌────────────────────────────────────────────────┐
│ Status Cards (from Epic 2.2)                   │
├────────────────────────────────────────────────┤
│ [Filters] [Search]              [Table|Board]  │
├────────────────────────────────────────────────┤
│                                                 │
│ Table or Kanban View                           │
│                                                 │
│                                                 │
└────────────────────────────────────────────────┘
```

### Kanban Columns

```
┌──────────┬──────────┬──────────┬──────────┬──────────┬──────────┬──────────┐
│ Draft    │ To-do    │ In Prog. │ Pending  │ In Review│ Done     │ Cancelled│
│ (3)      │ (5)      │ (2)      │ (1)      │ (2)      │ (45)     │ (1)      │
├──────────┼──────────┼──────────┼──────────┼──────────┼──────────┼──────────┤
│ [Card 1] │ [Card 1] │ [Card 1] │ [Card 1] │ [Card 1] │ [Card 1] │ [Card 1] │
│ [Card 2] │ [Card 2] │ [Card 2] │          │ [Card 2] │ [Card 2] │          │
│ [Card 3] │ [Card 3] │          │          │          │ ...      │          │
│          │ [Card 4] │          │          │          │          │          │
│          │ [Card 5] │          │          │          │          │          │
└──────────┴──────────┴──────────┴──────────┴──────────┴──────────┴──────────┘
```

## Testing Checklist

- [ ] Table view displays all required fields
- [ ] Kanban view groups by status correctly
- [ ] Default sort is Last Updated (newest first)
- [ ] Sorting works in table view
- [ ] Pagination works in table view
- [ ] Search filters requests correctly
- [ ] Status filter works
- [ ] Priority filter works
- [ ] Type filter works
- [ ] Date range filter works
- [ ] Multiple filters combine correctly (AND logic)
- [ ] Clear filters works
- [ ] Active filters display as chips
- [ ] View toggle switches between table and kanban
- [ ] View preference persists
- [ ] Drag-and-drop updates status in kanban
- [ ] Optimistic updates work correctly
- [ ] Real-time updates reflect changes
- [ ] New requests appear automatically
- [ ] Updated requests move in kanban
- [ ] Action menu opens and closes correctly
- [ ] Action menu items work
- [ ] Loading states display correctly
- [ ] Empty states display appropriately
- [ ] Error states handled gracefully
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] No console errors
- [ ] Accessibility: keyboard navigation
- [ ] Accessibility: screen reader support

## Performance Considerations

- Use virtualization for large lists (react-virtual or tanstack-virtual)
- Implement efficient pagination
- Debounce search input
- Optimize re-renders with React.memo
- Use query caching effectively
- Consider pagination for kanban columns with many cards

## Dependencies on Other Tasks

- **DEPENDS ON**: Epic 2 - User Story 2.1 (Status Workflow)
- **DEPENDS ON**: Epic 2 - User Story 2.2 (Status Cards) - shares same data
- **DEPENDS ON**: Epic 1 - User Story 1.3 (Overview Page) - container
- Uses existing DataTable and KanbanBoard components

## Blocks Other Tasks

- None directly

## Estimated Complexity

**High** - Complex data display with two different view modes, real-time updates, drag-and-drop, filtering, searching, sorting, and responsive design. Significant integration with existing components.

## Future Enhancements (Not in Scope)

- Bulk actions (select multiple requests)
- Column customization in table view
- Saved filter presets
- Export to CSV/Excel
- Print view
- Swimlanes in kanban (group by priority or type)
- Custom fields
- Inline editing in table cells
- Card templates
- Timeline view
- Calendar view
