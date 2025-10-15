# Environment Overview in Settings

## User Story

As a user, I want to view my project environments (Dev, QA, Staging, Production) with their URLs and status, so that I can quickly access and monitor my deployment environments.

## Overview

Implement an Environment Overview section in Settings that displays all project environments defined by the admin. Each environment shows its URL, notes, active status, and last pipeline timestamp. All fields are admin-defined and read-only for users.

## Acceptance Criteria

- ✅ Lists all environments: Dev, QA, Staging, Production
- ✅ Each environment displays:
  - Environment name
  - URL (clickable)
  - Notes
  - Active status indicator
  - Last pipeline timestamp
- ✅ All fields are admin-defined
- ✅ All fields are read-only for users
- ✅ Environments update when admin changes data
- ✅ Clean, scannable layout
- ✅ Accessible from Settings page

## Technical Approach

### Files to Create

```
app/(pages)/(dashboard)/settings/
├── environments/
│   ├── page.tsx                        # Environments page
│   └── components/
│       ├── environment-list.tsx        # List of all environments
│       ├── environment-card.tsx        # Individual environment display
│       ├── environment-status-badge.tsx # Active/Inactive badge
│       ├── pipeline-timestamp.tsx      # Formatted last pipeline time
│       └── empty-environments-state.tsx # No environments placeholder

app/_hooks/
└── environments/
    ├── use-get-environments.ts         # Fetch environments
    └── use-refresh-environments.ts     # Manual refresh hook

app/api/environments/
├── route.ts                            # List environments
└── [id]/
    └── route.ts                        # Get single environment (optional)

app/_types/
└── environment.ts                      # Environment type definitions
```

### Files to Modify

```
app/(pages)/(dashboard)/settings/page.tsx    # Add Environments tab
app/_services/endpoints/environments.ts      # Add environment endpoints
app/_services/query-keys.ts                  # Add environment query keys
```

### Database Changes

```sql
-- Environments table (admin-managed)
CREATE TABLE IF NOT EXISTS environments (
  id SERIAL PRIMARY KEY,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  name VARCHAR(50) NOT NULL, -- 'Dev', 'QA', 'Staging', 'Production'
  url TEXT,
  notes TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  last_pipeline_at TIMESTAMP,
  pipeline_status VARCHAR(20), -- 'success', 'failed', 'running', 'pending'
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_by INTEGER REFERENCES users(id),
  updated_by INTEGER REFERENCES users(id)
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_environments_project ON environments(project_id);
CREATE INDEX IF NOT EXISTS idx_environments_active ON environments(is_active);
CREATE INDEX IF NOT EXISTS idx_environments_order ON environments(project_id, display_order);
```

## Implementation Steps

### Step 1: Create Environment Type Definitions

1. Create `app/_types/environment.ts`:

   ```typescript
   export type EnvironmentName = "Dev" | "QA" | "Staging" | "Production";

   export type PipelineStatus =
     | "success"
     | "failed"
     | "running"
     | "pending"
     | null;

   export type Environment = {
     id: number;
     projectId: number;
     name: EnvironmentName;
     url: string | null;
     notes: string | null;
     isActive: boolean;
     lastPipelineAt: Date | null;
     pipelineStatus: PipelineStatus;
     displayOrder: number;
     createdAt: Date;
     updatedAt: Date;
   };
   ```

### Step 2: Create Database Migration

1. Create migration file for environments table
2. Run migration in development
3. Seed with default environment structure (optional):
   ```sql
   -- Example seed data
   INSERT INTO environments (project_id, name, display_order) VALUES
     (1, 'Dev', 1),
     (1, 'QA', 2),
     (1, 'Staging', 3),
     (1, 'Production', 4);
   ```

### Step 3: Create Environments API

1. Create `app/api/environments/route.ts`
2. GET handler:

   ```typescript
   export async function GET(request: Request) {
     const session = await getServerSession();
     if (!session?.user) {
       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
     }

     // Get user's project
     const project = await getUserProject(session.user.id);

     // Fetch environments for project
     const environments = await prisma.environment.findMany({
       where: { project_id: project.id },
       orderBy: { display_order: "asc" },
     });

     return NextResponse.json(environments);
   }
   ```

### Step 4: Create Get Environments Hook

1. Create `app/_hooks/environments/use-get-environments.ts`
2. Implement hook:
   ```typescript
   export function useGetEnvironments() {
     return useQuery({
       queryKey: queryKeys.environments.list(),
       queryFn: async () => {
         const { data } = await apiClient.get(environmentsEndpoints.list);
         return data as Environment[];
       },
       staleTime: 2 * 60 * 1000, // 2 minutes
       refetchOnWindowFocus: true,
     });
   }
   ```

### Step 5: Create Environment Card Component

1. Create `components/environment-card.tsx`
2. Display environment information:

   ```typescript
   type EnvironmentCardProps = {
     environment: Environment;
   };

   export function EnvironmentCard({ environment }: EnvironmentCardProps) {
     return (
       <Card>
         <CardHeader>
           <div className="flex items-center justify-between">
             <CardTitle>{environment.name}</CardTitle>
             <EnvironmentStatusBadge isActive={environment.isActive} />
           </div>
         </CardHeader>
         <CardContent>
           {/* URL */}
           {environment.url && (
             <div className="mb-3">
               <label className="text-sm font-medium">URL:</label>
               <a
                 href={environment.url}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="text-blue-600 hover:underline flex items-center gap-1"
               >
                 {environment.url}
                 <ExternalLink className="h-4 w-4" />
               </a>
             </div>
           )}

           {/* Notes */}
           {environment.notes && (
             <div className="mb-3">
               <label className="text-sm font-medium">Notes:</label>
               <p className="text-sm text-muted-foreground">
                 {environment.notes}
               </p>
             </div>
           )}

           {/* Pipeline Status */}
           <PipelineTimestamp
             lastPipelineAt={environment.lastPipelineAt}
             pipelineStatus={environment.pipelineStatus}
           />
         </CardContent>
       </Card>
     );
   }
   ```

### Step 6: Create Status Badge Component

1. Create `components/environment-status-badge.tsx`
2. Display active/inactive status:
   ```typescript
   export function EnvironmentStatusBadge({ isActive }: { isActive: boolean }) {
     return (
       <Badge variant={isActive ? "default" : "secondary"}>
         {isActive ? (
           <>
             <CircleCheck className="h-3 w-3 mr-1" />
             Active
           </>
         ) : (
           <>
             <CircleX className="h-3 w-3 mr-1" />
             Inactive
           </>
         )}
       </Badge>
     );
   }
   ```

### Step 7: Create Pipeline Timestamp Component

1. Create `components/pipeline-timestamp.tsx`
2. Display last pipeline information:

   ```typescript
   export function PipelineTimestamp({
     lastPipelineAt,
     pipelineStatus,
   }: {
     lastPipelineAt: Date | null;
     pipelineStatus: PipelineStatus;
   }) {
     if (!lastPipelineAt) {
       return (
         <div className="text-sm text-muted-foreground">
           No pipeline runs yet
         </div>
       );
     }

     return (
       <div className="flex items-center gap-2 text-sm">
         <label className="font-medium">Last Pipeline:</label>
         {pipelineStatus && <PipelineStatusIcon status={pipelineStatus} />}
         <time>{formatDistanceToNow(lastPipelineAt, { addSuffix: true })}</time>
       </div>
     );
   }
   ```

### Step 8: Create Environment List Component

1. Create `components/environment-list.tsx`
2. Display all environments:

   ```typescript
   export function EnvironmentList() {
     const { data: environments, isLoading, error } = useGetEnvironments();

     if (isLoading) {
       return <EnvironmentListSkeleton />;
     }

     if (error) {
       return <ErrorState error={error} />;
     }

     if (!environments || environments.length === 0) {
       return <EmptyEnvironmentsState />;
     }

     return (
       <div className="grid gap-4 md:grid-cols-2">
         {environments.map((env) => (
           <EnvironmentCard key={env.id} environment={env} />
         ))}
       </div>
     );
   }
   ```

### Step 9: Create Empty State Component

1. Create `components/empty-environments-state.tsx`
2. Display when no environments configured:
   ```
   No environments configured yet.
   Contact your admin to set up deployment environments.
   ```

### Step 10: Create Environments Page

1. Create `app/(pages)/(dashboard)/settings/environments/page.tsx`
2. Page layout:

   ```typescript
   export default function EnvironmentsPage() {
     return (
       <div className="space-y-6">
         <div>
           <h2 className="text-2xl font-bold">Environments</h2>
           <p className="text-muted-foreground">
             View your deployment environments and their current status.
           </p>
         </div>

         <EnvironmentList />
       </div>
     );
   }
   ```

### Step 11: Add Refresh Functionality (Optional)

1. Create `use-refresh-environments.ts`
2. Add refresh button to manually update data
3. Use React Query's `refetch` function

### Step 12: Add to Settings Tabs

1. Open `settings/page.tsx`
2. Add "Environments" tab
3. Route to environments page

### Step 13: Update Endpoints and Query Keys

1. Create/update `app/_services/endpoints/environments.ts`:

   ```typescript
   export const environmentsEndpoints = {
     list: "/api/environments",
     detail: (id: number) => `/api/environments/${id}`,
   };
   ```

2. Add to `app/_services/query-keys.ts`:
   ```typescript
   environments: {
     all: ['environments'] as const,
     lists: () => [...queryKeys.environments.all, 'list'] as const,
     list: () => [...queryKeys.environments.lists()] as const,
   }
   ```

### Step 14: Admin Panel Integration (Separate Task)

1. Document admin panel requirements for managing environments
2. Admin should be able to:
   - Create new environments
   - Edit environment details (URL, notes, status)
   - Update pipeline timestamps
   - Reorder environments
   - Delete environments
3. This is a separate admin-side implementation

### Step 15: Testing

1. Test environments page loads
2. Test environments list displays correctly
3. Test environment cards show all fields
4. Test URLs are clickable and open in new tab
5. Test active/inactive badges display correctly
6. Test pipeline timestamp formatting
7. Test empty state displays when no environments
8. Test loading state displays while fetching
9. Test error handling
10. Test responsive design
11. Test with various environment configurations

## UI Layout

### Environments Page

```
┌────────────────────────────────────────────────────────┐
│ Settings > Environments                                 │
├────────────────────────────────────────────────────────┤
│ Environments                                            │
│ View your deployment environments and their status.     │
├────────────────────────────────────────────────────────┤
│ ┌────────────────────────┐ ┌────────────────────────┐ │
│ │ Dev              Active│ │ QA               Active│ │
│ │                        │ │                        │ │
│ │ URL:                   │ │ URL:                   │ │
│ │ https://dev.app.com 🔗 │ │ https://qa.app.com 🔗  │ │
│ │                        │ │                        │ │
│ │ Notes:                 │ │ Notes:                 │ │
│ │ Development env for    │ │ Testing environment    │ │
│ │ active development     │ │                        │ │
│ │                        │ │                        │ │
│ │ Last Pipeline: ✅      │ │ Last Pipeline: ✅      │ │
│ │ 2 hours ago            │ │ 5 hours ago            │ │
│ └────────────────────────┘ └────────────────────────┘ │
│                                                         │
│ ┌────────────────────────┐ ┌────────────────────────┐ │
│ │ Staging          Active│ │ Production       Active│ │
│ │                        │ │                        │ │
│ │ URL:                   │ │ URL:                   │ │
│ │ https://stage.app.com🔗│ │ https://app.com 🔗     │ │
│ │                        │ │                        │ │
│ │ Notes:                 │ │ Notes:                 │ │
│ │ Pre-production testing │ │ Live production env    │ │
│ │                        │ │                        │ │
│ │ Last Pipeline: ✅      │ │ Last Pipeline: ✅      │ │
│ │ 1 day ago              │ │ 3 days ago             │ │
│ └────────────────────────┘ └────────────────────────┘ │
└────────────────────────────────────────────────────────┘
```

## Testing Checklist

- [ ] Environments page accessible from Settings
- [ ] Page displays environments in correct order
- [ ] All 4 standard environments display (Dev, QA, Staging, Production)
- [ ] Environment name displays correctly
- [ ] URL is clickable
- [ ] URL opens in new tab
- [ ] External link icon shows
- [ ] Notes display correctly
- [ ] Long notes wrap properly
- [ ] Active badge shows for active environments
- [ ] Inactive badge shows for inactive environments
- [ ] Last pipeline timestamp displays
- [ ] Pipeline timestamp formatting is relative (e.g., "2 hours ago")
- [ ] Pipeline status icon shows (if status exists)
- [ ] Empty state displays when no environments
- [ ] Loading skeleton displays while fetching
- [ ] Error state handles API failures
- [ ] Refresh button works (if implemented)
- [ ] Responsive on mobile (stacked cards)
- [ ] Responsive on tablet (2 columns)
- [ ] Responsive on desktop (2 columns)
- [ ] No edit functionality available (read-only enforced)

## Design Considerations

- Make URLs prominent and clearly clickable
- Use color coding for active/inactive status
- Make pipeline status easily scannable
- Provide clear visual hierarchy
- Use consistent card layout
- Show most critical info first
- Make notes readable but not overwhelming
- Consider adding environment-specific colors (e.g., Production = red border)

## Dependencies on Other Tasks

- None (standalone feature)

## Blocks Other Tasks

- None

## Estimated Complexity

**Low-Medium** - Straightforward read-only display of admin-managed data. Main complexity is admin panel integration (separate task).

## Future Enhancements (Not in Scope)

- Real-time pipeline status updates
- Pipeline history view
- Deployment logs access
- Direct deploy buttons (admin only)
- Environment health checks
- Custom environment types
- Environment variables display (secure)
- Resource usage metrics
- Cost tracking per environment
- Quick actions (restart, rollback)
