Implement Task Documentation
Start implementing a documented task by moving it from planned to in-progress:

1. Verify the task document exists in \_documents/planned/
2. Review the document to ensure all sections are complete:
   - Overview, Requirements, Technical Approach
   - Implementation Plan, Acceptance Criteria, Risks
3. Move document from planned to in-progress:
   ```bash
   mv _documents/planned/[task-name].md _documents/in-progress/[task-name].md
   ```
4. Create necessary file structure based on Implementation Plan
5. Set up any required dependencies or configurations
6. Begin implementation following the documented plan:
   - Start with the first step in Implementation Plan
   - Reference acceptance criteria throughout
   - Update documentation if approach changes significantly
7. Track progress against acceptance criteria as you implement
8. Keep notes of any deviations from original plan for completion documentation
