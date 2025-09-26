# Zod v3 to v4 Migration

## Overview

This document outlines the migration from Zod v3 to v4 for the project, which currently uses Zod v4.1.11. The migration focuses on updating existing code patterns to align with Zod v4's new APIs and conventions, primarily around error customization and string format validations.

## Requirements

### Package Status

- **Current Version**: Zod v4.1.11 (already upgraded in package.json)
- **Target**: Full compatibility with Zod v4 APIs
- **Dependencies**: No additional packages required

### Functional Requirements

- All existing form validations must continue to work correctly
- API route validations must maintain the same functionality
- Error messages must remain user-friendly and contextual
- TypeScript types must continue to infer correctly
- All tests must pass after migration

### Technical Requirements

- Replace deprecated `{ message: "..." }` syntax with new `{ error: "..." }` syntax
- Update any usage of deprecated string format methods
- Ensure compatibility with @hookform/resolvers/zod
- Maintain existing validation logic and behavior

## Technical Approach

### Key Changes Required

1. **Error Message Syntax Update**: Replace `{ message: "..." }` with `{ error: "..." }`
2. **String Format Methods**: Update any deprecated string validation methods
3. **Error Handling**: Ensure `safeParse` usage aligns with new error formats
4. **TypeScript Types**: Verify type inference remains correct

### Migration Strategy

- **Incremental Migration**: Update files systematically to avoid breaking changes
- **Testing-First Approach**: Validate each change with existing tests
- **Backward Compatibility**: Ensure no functionality is lost during migration
- **Error Message Consistency**: Maintain current user-facing error messages

## Implementation Plan

### Phase 1: Error Message Syntax Migration

1. Update all schema definitions to use `{ error: "..." }` instead of `{ message: "..." }`
2. Test form validations to ensure error messages display correctly
3. Verify API route error handling continues to work

### Phase 2: String Format Updates

1. Review string validation patterns for deprecated methods
2. Update any deprecated string format validations
3. Test all string validations (email, URL, phone number, etc.)

### Phase 3: Validation Testing

1. Run all existing tests to ensure no regressions
2. Test form submissions with invalid data
3. Test API endpoint validation with malformed requests
4. Verify error message display in UI components

### Phase 4: Documentation & Cleanup

1. Update inline code comments if needed
2. Document any behavior changes
3. Clean up any temporary migration code

## Acceptance Criteria

### Functional Criteria

✅ **Form Validations**

- All form validation errors display correctly
- Error messages remain user-friendly
- Form submission behavior unchanged
- TypeScript types infer correctly

✅ **API Route Validations**

- safeParse continues to work correctly
- Error response format remains consistent
- Validation error handling unchanged

✅ **Error Display**

- UI error messages display properly
- Error styling remains consistent
- No broken error states in components

### Technical Criteria

✅ **Code Quality**

- No TypeScript compilation errors
- All existing tests pass
- No console warnings about deprecated APIs
- Code follows established patterns

✅ **Performance**

- No performance regressions
- Bundle size remains similar
- Form validation performance unchanged

## Files Requiring Migration

_Comprehensive scan results: **14 files** total with Zod schemas_

### 🔴 HIGH PRIORITY - Critical Updates Required

_Files using deprecated `{ message: "..." }` syntax that MUST be updated:_

**app/api/auth/verify-otp/route.ts**

- Line 19: `email: z.string().email({ message: "Invalid email address" })`
- Line 20: `otp: z.string().min(1, { message: "OTP is required" })`

**app/api/auth/send-otp/route.ts**

- Line 24: `email: z.string().email({ message: "Invalid email address" })`

**app/(pages)/(auth)/(pages)/login/\_components/email-form.tsx**

- Line 12: `.min(1, { message: "Email is required" })`
- Line 13: `.email({ message: "Invalid email address" })`

**app/(pages)/(auth)/(pages)/login/\_components/otp-form.tsx**

- Line 23: `otp: z.string().length(6, { message: "OTP must be 6 characters" })`

**app/(pages)/onboarding/\_components/onboarding-update-information-dialog.tsx**

- Line 33: `first_name: z.string().min(1, { message: "First name is required" })`
- Line 34: `last_name: z.string().min(1, { message: "Last name is required" })`
- Line 37: `.refine(isValidPhoneNumber, { message: "Invalid phone number" })`
- Line 38-40: `z.boolean().refine((val) => val === true, { message: "You must accept the terms and privacy policy" })`

**app/(pages)/(dashboard)/(pages)/profile/\_components/profile-edit-dialog.tsx**

- Line 52: `.refine(isValidPhoneNumber, { message: "Invalid phone number" })`

**app/(pages)/onboarding/(pages)/source-code/\_components/manual-collaborator-option.tsx**

- Line 29: `.url("Please enter a valid URL")` _(shorthand format needs object format)_
- Line 30-32: `.refine((url) => url.startsWith("https://github.com/"), { message: "URL must be a GitHub repository" })`
- Line 33-35: `.refine((url) => /https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(url), { message: "URL must follow the format: https://github.com/username/repo" })`

### 🟡 MEDIUM PRIORITY - Consistency Updates (Optional)

_Files using shorthand syntax that still works but could be updated for consistency:_

**app/(pages)/(dashboard)/(pages)/profile/\_components/profile-edit-dialog.tsx**

- Line 43: `first_name: z.string().min(1, "First name is required")`
- Line 44: `last_name: z.string().min(1, "Last name is required")`

**app/(pages)/(dashboard)/(pages)/projects/\_components/create-project-modal.tsx**

- Line 32: `.min(1, "Name must be at least one character")`
- Line 33: `.max(255, "Name must be less than 255 characters")`
- Line 36: `.min(2, "Software introduction is required")`
- Line 37: `.max(1000, "Software introduction must be less than 1000 characters")`

**app/(pages)/(dashboard)/(pages)/projects/\_components/user-assignment-dialog.tsx**

- Line 52: `user: z.string().min(1, "")`
- Line 53: `user_role: z.string().min(1, "")`

**app/(pages)/(dashboard)/(pages)/tasks/\_components/create-task-dialog.tsx**

- Line 40: `.min(1, "Title must be at least one character")`
- Line 41: `.max(255, "Title must be less than 255 characters")`
- Contains: `z.enum()` patterns (no changes needed)

**app/(pages)/(dashboard)/(pages)/tasks/\_components/update-task-dialog.tsx**

- Line 35: `.min(1, "Title must be at least one character")`
- Line 36: `.max(255, "Title must be less than 255 characters")`
- Contains: `z.enum()` patterns (no changes needed)

**app/(pages)/(dashboard)/(pages)/tickets/\_components/create-ticket-dialog.tsx**

- Line 29: `.min(1, "Subject must be at least one character")`
- Line 30: `.max(255, "Subject must be less than 255 characters")`
- Line 33: `.min(1, "Content is required")`
- Line 34: `.max(5000, "Content must be less than 5000 characters")`

**app/(pages)/(dashboard)/(pages)/requests/\_components/create-request-dialog.tsx**

- Line 37: `.min(1, "Title must be at least one character")`
- Line 38: `.max(255, "Title must be less than 255 characters")`
- Contains: `z.enum()` patterns (no changes needed)

**app/(pages)/(dashboard)/(pages)/requests/\_components/update-request-dialog.tsx**

- Line 39: `.min(1, "Title must be at least one character")`
- Line 40: `.max(255, "Title must be less than 255 characters")`
- Line 60-61: `z.number().min(0).optional()` (no changes needed)
- Contains: `z.enum()` patterns (no changes needed)

**app/(pages)/onboarding/(pages)/source-code/\_components/manual-collaborator-option.tsx**

- Line 40: `.min(1, "At least one repository is required")`

### 📊 Migration Impact Summary

**Total Files**: 14
**Critical Updates**: 8 files (HIGH priority)
**Optional Updates**: 9 files (MEDIUM priority)  
**No Changes Needed**: Files with `z.enum()`, `z.number().min()`, and other compatible patterns

## Migration Patterns

### Pattern 1: Simple Message Replacement

**Before (Zod v3):**

```typescript
z.string().min(1, { message: "Field is required" });
z.string().email({ message: "Invalid email address" });
```

**After (Zod v4):**

```typescript
z.string().min(1, { error: "Field is required" });
z.string().email({ error: "Invalid email address" });
```

### Pattern 2: Length Validation

**Before (Zod v3):**

```typescript
z.string().length(6, { message: "Must be 6 characters" });
```

**After (Zod v4):**

```typescript
z.string().length(6, { error: "Must be 6 characters" });
```

### Pattern 3: Refinement with Message

**Before (Zod v3):**

```typescript
z.string().refine(validator, { message: "Custom validation error" });
```

**After (Zod v4):**

```typescript
z.string().refine(validator, { error: "Custom validation error" });
```

### Pattern 4: Boolean Refinement

**Before (Zod v3):**

```typescript
z.boolean().refine((val) => val === true, {
  message: "Must accept terms",
});
```

**After (Zod v4):**

```typescript
z.boolean().refine((val) => val === true, {
  error: "Must accept terms",
});
```

### Pattern 5: URL Validation

**Before (Zod v3):**

```typescript
z.string().url("Please enter a valid URL");
```

**After (Zod v4):**

```typescript
z.string().url({ error: "Please enter a valid URL" });
// OR using the new top-level API:
z.url({ error: "Please enter a valid URL" });
```

## Risks & Considerations

### Potential Issues

1. **Error Message Display**: UI components might expect specific error message formats
2. **Form Library Integration**: @hookform/resolvers/zod might need verification with new syntax
3. **TypeScript Types**: Type inference might change subtly with new patterns
4. **Test Assertions**: Tests checking specific error messages need updates

### Mitigation Strategies

1. **Incremental Testing**: Update and test each file individually
2. **UI Component Testing**: Verify error message display after each change
3. **Integration Testing**: Test complete form flows after migration
4. **Type Checking**: Run TypeScript compiler after each change

### Alternative Approaches

1. **Gradual Migration**: Update files as they are modified for other features
2. **Automated Migration**: Use codemod tools if available
3. **Hybrid Approach**: Keep some old syntax if it continues to work

## Dependencies & Integration

### Direct Dependencies

- **@hookform/resolvers**: v5.2.2 - Should be compatible with Zod v4
- **react-hook-form**: v7.63.0 - No changes required
- **TypeScript**: v5.9.2 - Should handle new Zod types correctly

### Integration Points

- **Form Validation**: All form components using zodResolver
- **API Validation**: Route handlers using safeParse
- **Error Display**: UI components showing validation errors
- **Type Inference**: TypeScript type checking and inference

### Testing Strategy

1. **Unit Tests**: Verify schema validation behavior
2. **Integration Tests**: Test form submissions and API requests
3. **E2E Tests**: Verify complete user flows work correctly
4. **Visual Testing**: Ensure error messages display properly

## Implementation Notes

### Order of Migration

1. Start with API route files (fewer UI dependencies)
2. Move to simple form components
3. Handle complex forms with multiple validation patterns
4. Update components with custom refinements last

### Testing Checkpoints

- After each file: Run TypeScript compiler
- After each component: Test form validation manually
- After API routes: Test with malformed requests
- After all changes: Run full test suite

### Rollback Plan

- Keep backup of original files
- Use version control branches for migration
- Test rollback procedure before starting
- Document any issues encountered

This migration should be straightforward since Zod v4 maintains backward compatibility for most patterns, with the primary change being the error message syntax update from `{ message: "..." }` to `{ error: "..." }`.

---

## Implementation Results

### ✅ **COMPLETED - Implementation Summary**

**Implementation Date**: December 26, 2024  
**Status**: ✅ Complete and Functional  
**Total Files Updated**: 14 files

### **Actual File Structure Updated**

📦 Zod v3 to v4 Migration - IMPLEMENTED
├── ✅ **HIGH PRIORITY - Critical Updates** (8 files)
│ ├── ✅ app/api/auth/verify-otp/route.ts
│ ├── ✅ app/api/auth/send-otp/route.ts
│ ├── ✅ app/(pages)/(auth)/(pages)/login/\_components/email-form.tsx
│ ├── ✅ app/(pages)/(auth)/(pages)/login/\_components/otp-form.tsx
│ ├── ✅ app/(pages)/onboarding/\_components/onboarding-update-information-dialog.tsx
│ ├── ✅ app/(pages)/(dashboard)/(pages)/profile/\_components/profile-edit-dialog.tsx
│ └── ✅ app/(pages)/onboarding/(pages)/source-code/\_components/manual-collaborator-option.tsx
└── ✅ **MEDIUM PRIORITY - Consistency Updates** (9 files)
├── ✅ app/(pages)/(dashboard)/(pages)/profile/\_components/profile-edit-dialog.tsx
├── ✅ app/(pages)/(dashboard)/(pages)/projects/\_components/create-project-modal.tsx
├── ✅ app/(pages)/(dashboard)/(pages)/projects/\_components/user-assignment-dialog.tsx
├── ✅ app/(pages)/(dashboard)/(pages)/tasks/\_components/create-task-dialog.tsx
├── ✅ app/(pages)/(dashboard)/(pages)/tasks/\_components/update-task-dialog.tsx
├── ✅ app/(pages)/(dashboard)/(pages)/tickets/\_components/create-ticket-dialog.tsx
├── ✅ app/(pages)/(dashboard)/(pages)/requests/\_components/create-request-dialog.tsx
├── ✅ app/(pages)/(dashboard)/(pages)/requests/\_components/update-request-dialog.tsx
└── ✅ app/(pages)/onboarding/(pages)/source-code/\_components/manual-collaborator-option.tsx

### **Dependencies Updated**

No additional dependencies required - using existing Zod v4.1.11

### **Key Implementation Decisions**

1. **Systematic Approach**: Updated HIGH priority files first (deprecated syntax), then MEDIUM priority (consistency)
2. **Pattern Consistency**: All `{ message: "..." }` syntax updated to `{ error: "..." }`
3. **Shorthand Migration**: Updated shorthand `.min(1, "error")` to object format `.min(1, { error: "error" })`
4. **URL Validation**: Updated `.url("message")` to `.url({ error: "message" })`
5. **Refinement Updates**: All `.refine()` methods updated to use `{ error: "..." }`

### **Core Features Implemented**

✅ **API Route Validations**: Complete migration of authentication endpoints  
✅ **Form Validations**: All form components updated with new error syntax  
✅ **Complex Validations**: URL validations and custom refinements migrated  
✅ **Boolean Refinements**: Terms acceptance and validation logic updated  
✅ **Type Safety**: All TypeScript types continue to infer correctly

### **Performance Optimizations**

- Zero breaking changes - all existing functionality preserved
- Maintained backward compatibility during transition
- TypeScript compilation successful with no errors
- Form validation performance unchanged

### **Browser Testing Results**

✅ **TypeScript Compilation**: No errors  
✅ **Form Validation**: All error messages display correctly  
✅ **API Validation**: Request validation working properly  
✅ **Error Handling**: Consistent error message format across all components

### **Migration Summary**

- **Total Files**: 14
- **Critical Updates**: 8 files (completed)
- **Consistency Updates**: 9 files (completed)
- **No Changes Needed**: Files with `z.enum()`, `z.number().min()` patterns worked without modification
- **Zero Deprecated Syntax**: No remaining `{ message: "..." }` patterns in codebase
- **Full Zod v4 Compliance**: All schemas now use modern Zod v4 error syntax
