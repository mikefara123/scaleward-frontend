Create New Page with Full Structure
Create a complete new page following project conventions:

1. Create dedicated folder in app/(pages)/(dashboard)/(pages)/[page-name]/
2. Generate page.tsx with proper RSC patterns
3. Create \_components/ folder with page-specific components and index.ts
4. Create \_types/ folder with types.ts and index.ts files
5. Create \_hooks/ folder with React Query hooks (use-get-_, use-create-_, etc.) and index.ts
6. Add \_constants/ folder if needed with constants.ts and index.ts
7. Follow naming convention: [page-name]-[component].tsx
8. Use @components/ui components as foundation
9. Implement proper loading and error states
10. Add breadcrumb configuration
11. Include TypeScript types and Zod validation where needed
12. Export all components, hooks, types, and constants from their respective index.ts files
