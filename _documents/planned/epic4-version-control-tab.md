# Version Control Tab in Settings

## User Story

As a user, I want to connect my code repository or upload project files through the Settings page, so that the development team has access to my codebase.

## Overview

Implement a Version Control tab in the Settings page that allows users to connect their GitHub repository via OAuth, or upload ZIP files. GitLab and Azure DevOps will show as "Coming Soon". All uploaded files are stored on GitHub (not internally), and users can request file deletion.

## Acceptance Criteria

- ✅ Users can connect GitHub repo via OAuth integration
- ✅ Repository connection status displayed clearly
- ✅ Users can upload ZIP file(s) with drag-and-drop
- ✅ ZIP files stored on GitHub (not internally)
- ✅ Uploaded files list displays:
  - Filename
  - Upload date/time
  - File size
  - Delete request option
- ✅ Delete button queues deletion request (nothing deleted instantly)
- ✅ "Delete requested" status shown for queued deletions
- ✅ GitLab shown as "Coming Soon"
- ✅ Azure DevOps shown as "Coming Soon"
- ✅ Tab accessible from Settings page

## Technical Approach

### Files to Create

```
app/(pages)/(dashboard)/settings/
├── version-control/
│   ├── page.tsx                        # Version Control tab page
│   └── components/
│       ├── github-connection-card.tsx  # GitHub OAuth connection
│       ├── repo-connection-status.tsx  # Show connection status
│       ├── zip-upload-card.tsx         # ZIP file upload interface
│       ├── uploaded-files-list.tsx     # List of uploaded files
│       ├── file-item.tsx               # Individual file display
│       ├── delete-request-dialog.tsx   # Confirm deletion request
│       └── coming-soon-card.tsx        # GitLab/Azure placeholders

app/_hooks/
├── version-control/
│   ├── use-github-connection.ts        # GitHub OAuth hook
│   ├── use-upload-zip.ts               # ZIP upload hook
│   ├── use-get-uploaded-files.ts       # Fetch uploaded files
│   └── use-request-file-deletion.ts    # Request file deletion

app/api/version-control/
├── github/
│   ├── connect/route.ts                # GitHub OAuth callback
│   ├── status/route.ts                 # Check connection status
│   └── disconnect/route.ts             # Disconnect GitHub
├── upload/
│   └── route.ts                        # Upload ZIP to GitHub storage
└── files/
    ├── route.ts                        # List uploaded files
    └── [id]/
        └── delete-request/route.ts     # Request file deletion
```

### Files to Modify

```
app/(pages)/(dashboard)/settings/
├── page.tsx                            # Add Version Control tab
└── layout.tsx                          # Settings layout with tabs

app/auth.ts                             # GitHub OAuth provider (if not already added)
app/_services/endpoints/version-control.ts  # Add version control endpoints
app/_services/query-keys.ts             # Add version control query keys
```

### Database Changes (if not already done in Epic 3)

```sql
-- GitHub integrations (may already exist from Epic 3)
CREATE TABLE IF NOT EXISTS github_integrations (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  repo_url VARCHAR(500) NOT NULL,
  repo_name VARCHAR(255),
  repo_owner VARCHAR(255),
  connected_at TIMESTAMP DEFAULT NOW(),
  access_token_encrypted TEXT,
  status VARCHAR(20) DEFAULT 'connected',
  last_synced_at TIMESTAMP
);

-- Uploaded files (may already exist from Epic 3)
CREATE TABLE IF NOT EXISTS uploaded_project_files (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  file_size BIGINT,
  github_storage_url TEXT,
  uploaded_at TIMESTAMP DEFAULT NOW(),
  delete_requested BOOLEAN DEFAULT FALSE,
  delete_requested_at TIMESTAMP,
  deleted_at TIMESTAMP
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_uploaded_files_user ON uploaded_project_files(user_id);
CREATE INDEX IF NOT EXISTS idx_uploaded_files_delete_requested ON uploaded_project_files(delete_requested);
```

## Implementation Steps

### Step 1: Create Settings Tab Structure

1. Open `app/(pages)/(dashboard)/settings/page.tsx`
2. If tabs don't exist, create tab system using shadcn/ui Tabs
3. Add "Version Control" tab
4. Route to version-control page

### Step 2: Create Version Control Page

1. Create `version-control/page.tsx`
2. Layout sections:
   - GitHub Connection Card (top)
   - File Upload Card (middle)
   - Uploaded Files List (middle)
   - Coming Soon Cards (bottom) - GitLab, Azure

### Step 3: Implement GitHub Connection Card

1. Create `components/github-connection-card.tsx`
2. Show connection states:
   - **Not Connected**: Show "Connect GitHub" button
   - **Connected**: Show connected repo name, disconnect option
   - **Connecting**: Show loading state
3. Use shadcn/ui Card component
4. Display:
   - GitHub logo/icon
   - Connection status
   - Connected repo name (if connected)
   - Last synced time
   - Connect/Disconnect button

### Step 4: Implement GitHub OAuth Hook

1. Create `_hooks/version-control/use-github-connection.ts`
2. Functions:
   - `connectGitHub()` - Initiate OAuth flow
   - `disconnectGitHub()` - Remove connection
   - `getConnectionStatus()` - Check if connected
3. Use mutations for connect/disconnect
4. Invalidate queries on success

### Step 5: Create GitHub OAuth API

1. Create `app/api/version-control/github/connect/route.ts`
2. Handle OAuth callback
3. Exchange code for access token
4. Store encrypted token
5. Create or update github_integrations record
6. Return success/error

7. Create `status/route.ts`:

   - Check if user has connected GitHub
   - Return connection details

8. Create `disconnect/route.ts`:
   - Remove github_integrations record
   - Revoke OAuth token if possible
   - Return success

### Step 6: Implement ZIP Upload Card

1. Create `components/zip-upload-card.tsx`
2. Use DropzoneUpload component from `@components/ui/dropzone-upload`
3. Features:
   - Drag-and-drop zone
   - File type validation (.zip only)
   - File size limit (e.g., 100MB)
   - Upload progress bar
   - Multiple file upload support
4. On upload success, refresh files list

### Step 7: Create ZIP Upload Hook

1. Create `_hooks/version-control/use-upload-zip.ts`
2. Use `useMutation` for upload
3. Upload file to API endpoint
4. Show progress using mutation state
5. Invalidate files query on success
6. Handle errors (file too large, invalid type, upload failed)

### Step 8: Implement ZIP Upload API

1. Create `app/api/version-control/upload/route.ts`
2. Accept multipart/form-data with ZIP file
3. Validate file type and size
4. Upload to GitHub storage using GitHub API:
   - Create blob in dedicated repo
   - Or use GitHub Gist for storage
5. Save metadata in uploaded_project_files table
6. Return file info and GitHub URL

### Step 9: Implement Uploaded Files List

1. Create `components/uploaded-files-list.tsx`
2. Fetch files using `use-get-uploaded-files` hook
3. Display in table or card grid:
   - Filename
   - Upload date (formatted)
   - File size (formatted: KB, MB)
   - Status badge (Uploaded, Delete Requested)
   - Delete request button
4. Show empty state if no files
5. Show loading skeleton while fetching

### Step 10: Create File Item Component

1. Create `components/file-item.tsx`
2. Display single file with:
   - File icon (ZIP icon)
   - Filename (truncated if long)
   - Upload date
   - File size
   - Action button (Delete request)
3. If delete requested, show different styling and "Delete Requested" badge
4. Disable delete button if already requested

### Step 11: Implement Get Files Hook

1. Create `_hooks/version-control/use-get-uploaded-files.ts`
2. Use `useQuery` to fetch files
3. Query key: `queryKeys.versionControl.files()`
4. Fetch from `/api/version-control/files`
5. Return files array with loading/error states

### Step 12: Create Files List API

1. Create `app/api/version-control/files/route.ts`
2. GET handler:
   - Fetch all files for current user's project
   - Include delete_requested status
   - Order by uploaded_at DESC
   - Return array of files

### Step 13: Implement Delete Request Flow

1. Create `components/delete-request-dialog.tsx`
2. Confirmation dialog:
   - Warning: File won't be deleted immediately
   - Explanation: Admin will review request
   - Confirm/Cancel buttons
3. On confirm, call delete request API

### Step 14: Create Delete Request Hook

1. Create `_hooks/version-control/use-request-file-deletion.ts`
2. Use `useMutation` for delete request
3. Call API to mark file for deletion
4. Optimistic update: immediately show "Delete Requested"
5. Invalidate files query on success

### Step 15: Create Delete Request API

1. Create `app/api/version-control/files/[id]/delete-request/route.ts`
2. POST handler:
   - Update file record: `delete_requested = true`
   - Set `delete_requested_at = NOW()`
   - Create admin notification
   - Return updated file
3. Don't actually delete file - admin reviews

### Step 16: Create Coming Soon Cards

1. Create `components/coming-soon-card.tsx`
2. Reusable component for GitLab and Azure
3. Props: platform name, logo, description
4. Display:
   - Platform logo/icon
   - Platform name
   - "Coming Soon" badge
   - Brief description
   - Optional: "Notify me" button for future launch
5. Use shadcn/ui Card with muted styling

### Step 17: Update Endpoints and Query Keys

1. Create `app/_services/endpoints/version-control.ts`:

   ```typescript
   export const versionControlEndpoints = {
     github: {
       connect: "/api/version-control/github/connect",
       status: "/api/version-control/github/status",
       disconnect: "/api/version-control/github/disconnect",
     },
     upload: "/api/version-control/upload",
     files: {
       list: "/api/version-control/files",
       deleteRequest: (id: string) =>
         `/api/version-control/files/${id}/delete-request`,
     },
   };
   ```

2. Add to `app/_services/query-keys.ts`:
   ```typescript
   versionControl: {
     all: ['version-control'] as const,
     github: () => [...queryKeys.versionControl.all, 'github'] as const,
     files: () => [...queryKeys.versionControl.all, 'files'] as const,
   }
   ```

### Step 18: Testing

1. Test GitHub OAuth connection flow
2. Test connection status display
3. Test GitHub disconnection
4. Test ZIP file upload (valid file)
5. Test ZIP file upload (invalid file type)
6. Test ZIP file upload (file too large)
7. Test uploaded files list displays correctly
8. Test delete request flow
9. Test delete requested status shows correctly
10. Test coming soon cards display
11. Test responsive design on all devices
12. Test error handling for all operations

## UI Layout

### Version Control Page

```
┌────────────────────────────────────────────────────────┐
│ Settings > Version Control                             │
├────────────────────────────────────────────────────────┤
│                                                         │
│ ┌──────────────────────────────────────────────────┐  │
│ │ 🐙 GitHub Repository                             │  │
│ │                                                  │  │
│ │ Status: Connected                                │  │
│ │ Repository: username/project-repo                │  │
│ │ Last synced: 2 hours ago                         │  │
│ │                                                  │  │
│ │ [Disconnect]                                     │  │
│ └──────────────────────────────────────────────────┘  │
│                                                         │
│ ┌──────────────────────────────────────────────────┐  │
│ │ 📦 Upload Project Files                          │  │
│ │                                                  │  │
│ │ ┌──────────────────────────────────────────┐    │  │
│ │ │                                          │    │  │
│ │ │   Drag and drop ZIP files here          │    │  │
│ │ │   or click to browse                    │    │  │
│ │ │                                          │    │  │
│ │ └──────────────────────────────────────────┘    │  │
│ │                                                  │  │
│ │ Maximum file size: 100MB                        │  │
│ └──────────────────────────────────────────────────┘  │
│                                                         │
│ ┌──────────────────────────────────────────────────┐  │
│ │ 📄 Uploaded Files                                │  │
│ │                                                  │  │
│ │ ┌─────────────────────────────────────────────┐ │  │
│ │ │ 📦 project-v1.zip    | 24.5 MB | 2024-01-15│ │  │
│ │ │                                    [Delete] │ │  │
│ │ └─────────────────────────────────────────────┘ │  │
│ │ ┌─────────────────────────────────────────────┐ │  │
│ │ │ 📦 backup.zip        | 15.2 MB | 2024-01-10│ │  │
│ │ │                       [Delete Requested]   │ │  │
│ │ └─────────────────────────────────────────────┘ │  │
│ └──────────────────────────────────────────────────┘  │
│                                                         │
│ ┌────────────────────┐  ┌────────────────────┐       │
│ │ 🦊 GitLab          │  │ 🔷 Azure DevOps    │       │
│ │ Coming Soon        │  │ Coming Soon        │       │
│ └────────────────────┘  └────────────────────┘       │
└────────────────────────────────────────────────────────┘
```

## Testing Checklist

- [ ] Settings page displays Version Control tab
- [ ] Version Control page loads correctly
- [ ] GitHub connection card displays
- [ ] "Connect GitHub" button works
- [ ] GitHub OAuth flow completes successfully
- [ ] Connection status shows "Connected" after OAuth
- [ ] Repository name displays correctly
- [ ] Disconnect button works
- [ ] ZIP upload card displays
- [ ] Drag-and-drop zone accepts ZIP files
- [ ] File type validation works (rejects non-ZIP)
- [ ] File size validation works (rejects > 100MB)
- [ ] Upload progress shows correctly
- [ ] Uploaded file appears in list immediately
- [ ] Files list displays all uploaded files
- [ ] File info displays correctly (name, size, date)
- [ ] Delete request button opens confirmation
- [ ] Delete request updates file status
- [ ] "Delete Requested" badge shows correctly
- [ ] Delete button disabled after request
- [ ] GitLab "Coming Soon" card displays
- [ ] Azure "Coming Soon" card displays
- [ ] Responsive design on mobile
- [ ] Responsive design on tablet
- [ ] Responsive design on desktop
- [ ] Error handling for failed uploads
- [ ] Error handling for failed OAuth
- [ ] No console errors

## Design Considerations

- Make GitHub connection prominent and trustworthy
- Clear indication of OAuth security
- Upload zone should be large and inviting
- File list should be scannable
- Delete request should require confirmation
- Coming Soon cards should look different from active features
- Provide helpful error messages
- Show loading states for all async operations

## Dependencies on Other Tasks

- May share GitHub OAuth implementation with Epic 3.3 (Existing Project Handover)
- Uses existing shadcn/ui components

## Blocks Other Tasks

- None

## Estimated Complexity

**Medium-High** - GitHub OAuth integration, file upload to external storage, delete request workflow, and multiple UI components. Moderate complexity with existing component reuse possible.

## Future Enhancements (Not in Scope)

- Multiple GitHub repositories
- GitLab integration
- Azure DevOps integration
- Bitbucket support
- File preview/download
- File versioning
- Folder structure support
- Direct sync from repository
- Webhook integration for auto-sync
- Compare file versions
