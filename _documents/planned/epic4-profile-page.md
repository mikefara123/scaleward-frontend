# Profile Page

## User Story

As a user, I want to view my personal and project information in one place, and control my notification preferences, so that I can keep my profile up-to-date and manage how I receive updates.

## Overview

Implement a Profile page that displays user's personal information (name, email, phone, profile picture) and project information (name, created date, description, tech stack, status). All information fields are read-only. Users can toggle notification preferences for email and in-app notifications.

## Acceptance Criteria

- ✅ Personal information section displays (read-only):
  - First name
  - Last name
  - Email address
  - Phone number
  - Profile picture
- ✅ Project information section displays (read-only):
  - Project name
  - Created date
  - Project description
  - Tech stack
  - Project status
- ✅ Notifications toggle works and saves preferences:
  - Email notifications toggle
  - In-app notifications toggle
  - Future: Push notifications toggle
- ✅ Toggle changes persist after page refresh
- ✅ Clean, professional layout
- ✅ Responsive design

## Technical Approach

### Files to Create

```
app/(pages)/(dashboard)/profile/
├── page.tsx                            # Main profile page
├── components/
│   ├── personal-info-section.tsx       # Personal information display
│   ├── project-info-section.tsx        # Project information display
│   ├── notifications-section.tsx       # Notification preferences
│   ├── profile-avatar-display.tsx      # Large profile picture display
│   └── info-field.tsx                  # Reusable read-only field component
├── _hooks/
│   ├── use-get-profile.ts              # Fetch user profile data
│   └── use-update-notifications.ts     # Update notification preferences
└── _types.ts                           # Profile-specific types

app/api/profile/
├── route.ts                            # Get profile data
└── notifications/
    └── route.ts                        # Update notification preferences
```

### Files to Modify

```
app/_types/user.ts                      # Extend User type with notification preferences
app/_services/endpoints/profile.ts      # Add profile endpoints
app/_services/query-keys.ts             # Add profile query keys
```

### Database Changes

```sql
-- Add notification preferences to users table
ALTER TABLE users ADD COLUMN IF NOT EXISTS notification_preferences JSONB DEFAULT '{
  "email": true,
  "in_app": true,
  "push": false
}'::jsonb;

-- Add profile picture URL if not exists
ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_picture_url TEXT;

-- Ensure project fields exist
ALTER TABLE projects ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS tech_stack TEXT[];
ALTER TABLE projects ADD COLUMN IF NOT EXISTS status VARCHAR(50);
```

## Implementation Steps

### Step 1: Create Profile Data Types

1. Create/update types in `_types.ts`:

   ```typescript
   export type NotificationPreferences = {
     email: boolean;
     inApp: boolean;
     push: boolean;
   };

   export type UserProfile = {
     id: number;
     firstName: string;
     lastName: string;
     email: string;
     phone: string | null;
     profilePictureUrl: string | null;
     notificationPreferences: NotificationPreferences;
     createdAt: Date;
   };

   export type ProjectInfo = {
     id: number;
     name: string;
     description: string | null;
     techStack: string[];
     status: string;
     createdAt: Date;
   };
   ```

### Step 2: Create Profile API Endpoint

1. Create `app/api/profile/route.ts`
2. GET handler:

   ```typescript
   export async function GET(request: Request) {
     const session = await getServerSession();
     if (!session?.user) {
       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
     }

     // Fetch user data
     const user = await prisma.user.findUnique({
       where: { id: session.user.id },
       select: {
         id: true,
         first_name: true,
         last_name: true,
         email: true,
         phone: true,
         profile_picture_url: true,
         notification_preferences: true,
         created_at: true,
       },
     });

     // Fetch user's project
     const project = await prisma.project.findFirst({
       where: { user_id: session.user.id },
       select: {
         id: true,
         name: true,
         description: true,
         tech_stack: true,
         status: true,
         created_at: true,
       },
     });

     return NextResponse.json({ user, project });
   }
   ```

### Step 3: Create Get Profile Hook

1. Create `_hooks/use-get-profile.ts`
2. Implement hook:
   ```typescript
   export function useGetProfile() {
     return useQuery({
       queryKey: queryKeys.profile.detail(),
       queryFn: async () => {
         const { data } = await apiClient.get(profileEndpoints.get);
         return data as { user: UserProfile; project: ProjectInfo };
       },
       staleTime: 5 * 60 * 1000, // 5 minutes
     });
   }
   ```

### Step 4: Create Reusable Info Field Component

1. Create `components/info-field.tsx`
2. Display label and read-only value:

   ```typescript
   type InfoFieldProps = {
     label: string;
     value: string | null | undefined;
     placeholder?: string;
   };

   export function InfoField({
     label,
     value,
     placeholder = "Not set",
   }: InfoFieldProps) {
     return (
       <div className="space-y-1">
         <label className="text-sm font-medium text-muted-foreground">
           {label}
         </label>
         <p className="text-base">
           {value || (
             <span className="text-muted-foreground">{placeholder}</span>
           )}
         </p>
       </div>
     );
   }
   ```

### Step 5: Create Profile Avatar Display

1. Create `components/profile-avatar-display.tsx`
2. Display large profile picture:
   ```typescript
   export function ProfileAvatarDisplay({
     src,
     name,
   }: {
     src: string | null;
     name: string;
   }) {
     return (
       <div className="flex justify-center">
         <Avatar className="h-32 w-32">
           {src ? (
             <AvatarImage src={src} alt={name} />
           ) : (
             <AvatarFallback className="text-4xl">
               {getInitials(name)}
             </AvatarFallback>
           )}
         </Avatar>
       </div>
     );
   }
   ```

### Step 6: Create Personal Info Section

1. Create `components/personal-info-section.tsx`
2. Display personal information:

   ```typescript
   export function PersonalInfoSection({ user }: { user: UserProfile }) {
     return (
       <Card>
         <CardHeader>
           <CardTitle>Personal Information</CardTitle>
           <CardDescription>Your account details</CardDescription>
         </CardHeader>
         <CardContent className="space-y-6">
           {/* Profile Picture */}
           <ProfileAvatarDisplay
             src={user.profilePictureUrl}
             name={`${user.firstName} ${user.lastName}`}
           />

           {/* Information Fields */}
           <div className="grid gap-4 md:grid-cols-2">
             <InfoField label="First Name" value={user.firstName} />
             <InfoField label="Last Name" value={user.lastName} />
             <InfoField label="Email" value={user.email} />
             <InfoField label="Phone" value={user.phone} />
           </div>

           <Separator />

           <p className="text-sm text-muted-foreground">
             To update your personal information, please contact support.
           </p>
         </CardContent>
       </Card>
     );
   }
   ```

### Step 7: Create Project Info Section

1. Create `components/project-info-section.tsx`
2. Display project information:

   ```typescript
   export function ProjectInfoSection({ project }: { project: ProjectInfo }) {
     return (
       <Card>
         <CardHeader>
           <CardTitle>Project Information</CardTitle>
           <CardDescription>Details about your project</CardDescription>
         </CardHeader>
         <CardContent className="space-y-4">
           <InfoField label="Project Name" value={project.name} />

           <InfoField
             label="Created Date"
             value={format(new Date(project.createdAt), "PPP")}
           />

           <InfoField label="Status" value={project.status} />

           <div className="space-y-1">
             <label className="text-sm font-medium text-muted-foreground">
               Description
             </label>
             <p className="text-base whitespace-pre-wrap">
               {project.description || (
                 <span className="text-muted-foreground">No description</span>
               )}
             </p>
           </div>

           <div className="space-y-1">
             <label className="text-sm font-medium text-muted-foreground">
               Tech Stack
             </label>
             {project.techStack && project.techStack.length > 0 ? (
               <div className="flex flex-wrap gap-2">
                 {project.techStack.map((tech) => (
                   <Badge key={tech} variant="secondary">
                     {tech}
                   </Badge>
                 ))}
               </div>
             ) : (
               <p className="text-muted-foreground">Not specified</p>
             )}
           </div>
         </CardContent>
       </Card>
     );
   }
   ```

### Step 8: Create Notifications Section

1. Create `components/notifications-section.tsx`
2. Implement toggles:

   ```typescript
   export function NotificationsSection({
     preferences,
   }: {
     preferences: NotificationPreferences;
   }) {
     const updateNotifications = useUpdateNotifications();

     const handleToggle = async (
       key: keyof NotificationPreferences,
       value: boolean
     ) => {
       await updateNotifications.mutateAsync({
         ...preferences,
         [key]: value,
       });
     };

     return (
       <Card>
         <CardHeader>
           <CardTitle>Notification Preferences</CardTitle>
           <CardDescription>Manage how you receive updates</CardDescription>
         </CardHeader>
         <CardContent className="space-y-4">
           {/* Email Notifications */}
           <div className="flex items-center justify-between">
             <div className="space-y-0.5">
               <label className="font-medium">Email Notifications</label>
               <p className="text-sm text-muted-foreground">
                 Receive updates via email
               </p>
             </div>
             <Switch
               checked={preferences.email}
               onCheckedChange={(checked) => handleToggle("email", checked)}
             />
           </div>

           <Separator />

           {/* In-App Notifications */}
           <div className="flex items-center justify-between">
             <div className="space-y-0.5">
               <label className="font-medium">In-App Notifications</label>
               <p className="text-sm text-muted-foreground">
                 Show notifications within the application
               </p>
             </div>
             <Switch
               checked={preferences.inApp}
               onCheckedChange={(checked) => handleToggle("inApp", checked)}
             />
           </div>

           <Separator />

           {/* Push Notifications (Future) */}
           <div className="flex items-center justify-between opacity-50">
             <div className="space-y-0.5">
               <label className="font-medium">Push Notifications</label>
               <p className="text-sm text-muted-foreground">Coming soon</p>
             </div>
             <Switch checked={false} disabled />
           </div>
         </CardContent>
       </Card>
     );
   }
   ```

### Step 9: Create Update Notifications Hook

1. Create `_hooks/use-update-notifications.ts`
2. Implement mutation:

   ```typescript
   export function useUpdateNotifications() {
     const queryClient = useQueryClient();

     return useMutation({
       mutationFn: async (preferences: NotificationPreferences) => {
         const { data } = await apiClient.patch(
           profileEndpoints.notifications,
           { preferences }
         );
         return data;
       },
       onSuccess: () => {
         // Invalidate profile query
         queryClient.invalidateQueries({
           queryKey: queryKeys.profile.detail(),
         });

         // Show success toast
         toast.success("Notification preferences updated");
       },
       onError: () => {
         toast.error("Failed to update preferences");
       },
     });
   }
   ```

### Step 10: Create Notifications API

1. Create `app/api/profile/notifications/route.ts`
2. PATCH handler:

   ```typescript
   export async function PATCH(request: Request) {
     const session = await getServerSession();
     if (!session?.user) {
       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
     }

     const { preferences } = await request.json();

     // Update user notification preferences
     const user = await prisma.user.update({
       where: { id: session.user.id },
       data: {
         notification_preferences: preferences,
       },
     });

     return NextResponse.json({
       success: true,
       preferences: user.notification_preferences,
     });
   }
   ```

### Step 11: Create Profile Page

1. Create `app/(pages)/(dashboard)/profile/page.tsx`
2. Compose page:

   ```typescript
   export default function ProfilePage() {
     const { data, isLoading } = useGetProfile();

     if (isLoading) {
       return <ProfilePageSkeleton />;
     }

     if (!data) {
       return <ErrorState message="Failed to load profile" />;
     }

     return (
       <div className="space-y-6">
         <div>
           <h1 className="text-3xl font-bold">Profile</h1>
           <p className="text-muted-foreground">
             View and manage your account information
           </p>
         </div>

         <div className="grid gap-6 lg:grid-cols-2">
           {/* Left Column */}
           <div className="space-y-6">
             <PersonalInfoSection user={data.user} />
             <NotificationsSection
               preferences={data.user.notificationPreferences}
             />
           </div>

           {/* Right Column */}
           <div>
             <ProjectInfoSection project={data.project} />
           </div>
         </div>
       </div>
     );
   }
   ```

### Step 12: Update Endpoints and Query Keys

1. Create/update `app/_services/endpoints/profile.ts`:

   ```typescript
   export const profileEndpoints = {
     get: "/api/profile",
     notifications: "/api/profile/notifications",
   };
   ```

2. Add to `app/_services/query-keys.ts`:
   ```typescript
   profile: {
     all: ['profile'] as const,
     detail: () => [...queryKeys.profile.all, 'detail'] as const,
   }
   ```

### Step 13: Navigation Integration

1. Add Profile link to user menu in header
2. Add Profile link to settings navigation (if applicable)
3. Test navigation from various parts of app

### Step 14: Testing

1. Test profile page loads correctly
2. Test all personal info displays
3. Test all project info displays
4. Test profile picture displays (with and without image)
5. Test initials fallback for profile picture
6. Test email notification toggle
7. Test in-app notification toggle
8. Test preferences persist after page refresh
9. Test preferences persist after logout/login
10. Test responsive layout on mobile, tablet, desktop
11. Test loading states
12. Test error states

## UI Layout

```
┌────────────────────────────────────────────────────────────────┐
│ Profile                                                         │
│ View and manage your account information                       │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌──────────────────────────┐  ┌──────────────────────────────┐│
│ │ Personal Information     │  │ Project Information          ││
│ │                          │  │                              ││
│ │      [Profile Pic]       │  │ Project Name: My SaaS App   ││
│ │          or              │  │ Created: Jan 15, 2024       ││
│ │         [AS]             │  │ Status: Active              ││
│ │                          │  │                             ││
│ │ First Name: Alice        │  │ Description:                ││
│ │ Last Name:  Smith        │  │ A task management...        ││
│ │ Email:      alice@...    │  │                             ││
│ │ Phone:      +1 555...    │  │ Tech Stack:                 ││
│ │                          │  │ [React] [Node.js]           ││
│ │ To update, contact       │  │ [PostgreSQL]                ││
│ │ support.                 │  │                             ││
│ └──────────────────────────┘  └──────────────────────────────┘│
│                                                                 │
│ ┌──────────────────────────┐                                   │
│ │ Notification Preferences │                                   │
│ │                          │                                   │
│ │ Email Notifications      │                         [✓]       │
│ │ Receive updates via      │                                   │
│ │ email                    │                                   │
│ │                          │                                   │
│ │ In-App Notifications     │                         [✓]       │
│ │ Show within app          │                                   │
│ │                          │                                   │
│ │ Push Notifications       │                         [ ]       │
│ │ Coming soon              │                                   │
│ └──────────────────────────┘                                   │
└────────────────────────────────────────────────────────────────┘
```

## Testing Checklist

- [ ] Profile page accessible from navigation
- [ ] Page loads without errors
- [ ] Personal info section displays
- [ ] First name displays correctly
- [ ] Last name displays correctly
- [ ] Email displays correctly
- [ ] Phone displays correctly (or "Not set")
- [ ] Profile picture displays (if exists)
- [ ] Initials fallback displays (if no picture)
- [ ] Project info section displays
- [ ] Project name displays
- [ ] Created date formatted correctly
- [ ] Project status displays
- [ ] Project description displays (or "No description")
- [ ] Tech stack badges display
- [ ] Tech stack shows "Not specified" if empty
- [ ] Notifications section displays
- [ ] Email toggle works
- [ ] In-app toggle works
- [ ] Push toggle shows as disabled/coming soon
- [ ] Toggle changes save to database
- [ ] Toggle state persists after page refresh
- [ ] Toggle state persists after logout/login
- [ ] Success toast shows after toggle
- [ ] Error toast shows if save fails
- [ ] Loading skeleton displays while loading
- [ ] Responsive layout on mobile
- [ ] Responsive layout on tablet
- [ ] Responsive layout on desktop
- [ ] No console errors

## Design Considerations

- Make profile picture prominent
- Clear visual hierarchy between sections
- Use cards to group related information
- Make read-only nature clear
- Provide guidance on how to update info
- Make toggles easy to understand
- Show immediate feedback for toggle changes
- Use appropriate spacing and alignment

## Dependencies on Other Tasks

- None (standalone feature)

## Blocks Other Tasks

- None

## Estimated Complexity

**Medium** - Multiple sections with different data sources, notification preferences with persistence, and responsive layout. Moderate complexity.

## Future Enhancements (Not in Scope)

- Editable personal information
- Profile picture upload
- Password change functionality
- 2FA settings
- Connected accounts (OAuth)
- Activity log
- Account deletion
- Data export
- Privacy settings
- Language preferences
- Timezone settings
- Theme preferences (dark/light)
