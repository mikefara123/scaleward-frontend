# Test Utilities

This directory contains utilities to help with testing the Scaleward application.

## Authentication

The authentication utilities provide functions to automatically authenticate users during tests.

### Basic Authentication

For simple authentication, you can use the `login` function directly:

```typescript
import { login } from "./utils/auth";

test("some test", async ({ page }) => {
  await login(page);
  // Test authenticated functionality
});
```

### WithAuthentication Hook

For multiple tests requiring authentication, use the `withAuthentication` function in a `beforeEach` hook:

```typescript
import { test } from "@playwright/test";
import { withAuthentication } from "./utils/auth";

test.describe("Feature Group", () => {
  test.beforeEach(withAuthentication());

  test("test 1", async ({ page }) => {
    // Page is already authenticated
  });

  test("test 2", async ({ page }) => {
    // Page is already authenticated
  });
});
```

### AuthenticatedPage Fixture

For the most elegant approach, use the custom `authenticatedPage` fixture:

```typescript
import { test, expect } from "./utils/test-setup";

test("user can access dashboard", async ({ authenticatedPage: page }) => {
  // The page is already authenticated
  await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();
});
```

This approach is recommended as it makes tests more readable and reduces boilerplate code.

## Example Usage

See `tests/examples/authenticated-test.ts` for complete examples of how to use these utilities.
