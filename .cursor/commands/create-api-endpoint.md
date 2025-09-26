Create API Endpoint with Full Integration
Create a complete API endpoint following project architecture:

1. Define endpoints in app/\_services/endpoints/[feature].ts
2. Add query keys to app/\_services/query-keys.ts with hierarchical structure
3. Create React Query hooks in page/\_hooks/ (use-get-_, use-create-_, etc.)
4. Use apiClient from app/\_services/axios.ts (never create new instances)
5. Add proper TypeScript types in page/\_types/types.ts
6. Implement error handling following project patterns
7. Add Zod validation for request/response schemas
8. Configure proper staleTime and gcTime for caching
9. Include optimistic updates for mutations
10. Add proper loading and error states
11. Export endpoints from endpoints/index.ts
12. Test with different scenarios and edge cases
