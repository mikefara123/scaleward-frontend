Commit Changes
Commit changes based on task type (big feature or small change):

1. Determine the task type:

   - **Big Task**: Has documentation in \_documents/
   - **Small Task**: No documentation needed (bug fixes, UI tweaks, etc.)

2. For **Big Tasks** (with documentation):

   **Initial Commit** (starting implementation):

   ```bash
   feat([scope]): start [feature-name] implementation

   - Set up initial file structure
   - Add base components/functions
   - Configure dependencies

   Ref: _documents/in-progress/[task-name].md
   ```

   **Progress Commits** (during implementation):

   ```bash
   feat([scope]): implement [specific-feature-aspect]

   - Detailed change 1
   - Detailed change 2
   - Detailed change 3

   Part of: _documents/in-progress/[task-name].md
   ```

   **Completion Commit** (finishing implementation):

   ```bash
   feat([scope]): complete [feature-name] implementation

   - Summary of completed functionality
   - All acceptance criteria met
   - Testing and optimization done

   Closes: _documents/in-progress/[task-name].md
   ```

   **Documentation Commit** (after moving to completed):

   ```bash
   docs([scope]): finalize [feature-name] documentation

   - Added implementation results section
   - Documented actual file structure
   - Noted deviations and learnings
   - Moved to completed folder

   Completed: _documents/completed/[task-name].md
   ```

3. For **Small Tasks** (no documentation):

   **Bug Fix**:

   ```bash
   fix([scope]): [brief-description]

   - What was broken
   - How it was fixed
   - Any related changes
   ```

   **Style/UI Change**:

   ```bash
   style([scope]): [brief-description]

   - Visual change 1
   - Visual change 2
   ```

   **Refactoring**:

   ```bash
   refactor([scope]): [brief-description]

   - What was refactored
   - Why it was needed
   - Benefits achieved
   ```

   **Performance**:

   ```bash
   perf([scope]): [brief-description]

   - Performance issue addressed
   - Optimization technique used
   - Improvement achieved
   ```

   **Maintenance/Config**:

   ```bash
   chore([scope]): [brief-description]

   - Change 1
   - Change 2
   ```

4. Common scopes: auth, dashboard, ui, api, hooks, services, config, deps, docs

5. Commit message rules:

   - Use imperative mood ("add" not "added")
   - Keep subject under 50 characters
   - Don't capitalize first letter
   - No period at end of subject
   - Separate subject from body with blank line
   - Add `!` after scope for breaking changes

6. Execute the commit:
   ```bash
   git add .
   git commit -m "[commit message following above format]"
   ```
