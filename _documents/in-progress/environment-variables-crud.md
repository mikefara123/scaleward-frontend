# Environment Variables CRUD Implementation

## Overview

Implement full CRUD (Create, Read, Update, Delete) functionality for environment variables management. Users should be able to add, view, edit, and delete environment variables with their keys and values. Values should be hidden by default with a toggle to show/hide them for security.

## Requirements

### Functional Requirements

- **Display Environment Variables**
  - Show all environment variables in a table/card layout
  - Display key names visibly
  - Hide values by default with asterisks (****)
  - Eye icon to toggle value visibility
  - Show edit and delete actions for each variable

- **Create Environment Variable**
  - Dialog with form to add new variable
  - Input fields: Key and Value
  - Validation for required fields
  - Key should be unique
  - Success/error toast notifications

- **Edit Environment Variable**
  - Same dialog reused for editing
  - Pre-fill form with existing key and value
  - Change dialog title to "Edit Environment Variable"
  - Update existing variable on save
  - Prevent editing key name (or handle key changes)

- **Delete Environment Variable**
  - Confirmation before deletion
  - Remove variable from list
  - Show success notification

### Technical Requirements

- Use existing UI components from `@components/ui`
- Follow project's data fetching architecture (React Query + Axios)
- Implement proper form validation with Zod
- Use React Hook Form for form management
- Proper error handling and loading states
- Responsive design for mobile and desktop

### Business Requirements

- Environment variables are project-specific
- No separation between production/development environments (single set per project)
- Values should be treated as sensitive data
- Only authorized users can manage environment variables

## Technical Approach

### Architecture Decisions

1. **Data Structure**
   - Environment variables stored per project
   - Each variable has: id, key, value, created_at, updated_at
   - Key must be unique within a project

2. **UI Components**
   - Table layout for displaying variables
   - Dialog component for create/edit modal
   - Form with key and value inputs
   - Toggle button for value visibility
   - Action buttons (edit, delete) for each row

3. **State Management**
   - React Query for server state
   - Local state for dialog open/close
   - Local state for value visibility toggles
   - Form state managed by React Hook Form

### Key Components/Files to be Created

1. **Environment Variables Page** (`environment-variables/page.tsx`)
   - Main page component
   - Display table of environment variables
   - Handle create/edit dialog state

2. **Components**
   - `env-var-dialog.tsx` - Create/edit dialog
   - `env-var-form.tsx` - Form component
   - `env-var-table.tsx` - Table display
   - `env-var-actions.tsx` - Edit/delete action buttons

3. **Hooks**
   - `use-get-env-vars.ts` - Fetch all env variables
   - `use-create-env-var.ts` - Create new variable
   - `use-update-env-var.ts` - Update existing variable
   - `use-delete-env-var.ts` - Delete variable

4. **Types**
   - `_types.ts` - TypeScript definitions for env variables

5. **API Endpoints**
   - Define endpoints in `app/_services/endpoints/`
   - Add query keys to `app/_services/query-keys.ts`

### Dependencies

**Existing Dependencies (No new installations needed)**
- `@components/ui/dialog` - Modal dialog
- `@components/ui/button` - Action buttons
- `@components/ui/input` - Form inputs
- `@components/ui/form` - Form wrapper
- `@components/ui/table` - Table display
- `react-hook-form` - Form management
- `zod` - Form validation
- `lucide-react` - Icons (Eye, EyeOff, Edit, Trash)

## Implementation Plan

### Phase 1: Setup Types and API Configuration

1. Create types file for environment variables
2. Add API endpoints to endpoints configuration
3. Add query keys for environment variables

### Phase 2: React Query Hooks

4. Create hook for fetching environment variables
5. Create hook for creating environment variables
6. Create hook for updating environment variables
7. Create hook for deleting environment variables

### Phase 3: UI Components

8. Create environment variables table component
9. Create environment variable form component
10. Create create/edit dialog component
11. Create action buttons component

### Phase 4: Main Page Integration

12. Update main environment variables page
13. Integrate all components
14. Add state management for dialog and editing

### Phase 5: Features and Polish

15. Implement value visibility toggle
16. Add delete confirmation
17. Add loading states
18. Add error handling
19. Test all CRUD operations

## Acceptance Criteria

### Display
- ✅ Environment variables displayed in table format
- ✅ Keys are visible
- ✅ Values are hidden by default
- ✅ Eye icon toggles value visibility
- ✅ Edit and delete buttons for each variable
- ✅ Empty state when no variables exist

### Create
- ✅ Dialog opens when clicking "Add Variable" button
- ✅ Form has Key and Value fields
- ✅ Both fields are required
- ✅ Key must be unique
- ✅ Success toast on creation
- ✅ Dialog closes after successful creation
- ✅ Table updates with new variable

### Edit
- ✅ Dialog opens with pre-filled values
- ✅ Dialog title shows "Edit Environment Variable"
- ✅ Values can be updated
- ✅ Success toast on update
- ✅ Dialog closes after successful update
- ✅ Table updates with changed values

### Delete
- ✅ Confirmation dialog before deletion
- ✅ Variable is removed from table
- ✅ Success toast on deletion

### User Experience
- ✅ Responsive design on all devices
- ✅ Proper loading states
- ✅ Clear error messages
- ✅ Form validation works correctly
- ✅ Smooth interactions

### Technical Quality
- ✅ Code follows project conventions
- ✅ TypeScript types properly defined
- ✅ React Query cache updates correctly
- ✅ No memory leaks
- ✅ Proper error boundaries

## Risks & Considerations

### Potential Challenges

1. **API Endpoints May Not Exist**
   - Need to check if backend API exists
   - May need to create mock data for development
   - Will implement assuming API exists per project standards

2. **Key Uniqueness Validation**
   - Must validate on both client and server
   - Need to handle duplicate key errors gracefully

3. **Value Security**
   - Values should not be logged
   - Consider encryption in future
   - Hide values by default for security

### Future Enhancements

- Environment-specific variables (dev/staging/prod)
- Variable history/audit log
- Bulk import/export
- Variable encryption at rest
- Access control per variable
- Variable usage tracking

## Notes

- This implements the placeholder environment variables page
- Single environment (no dev/prod separation) as per requirements
- Values hidden by default for security best practices
- Reusable dialog component for both create and edit operations

