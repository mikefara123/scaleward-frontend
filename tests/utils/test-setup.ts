import { test as base, Page } from "@playwright/test";
import { login } from "./auth";

// Define the type for our custom fixtures
type CustomFixtures = {
  authenticatedPage: Page;
};

/**
 * Custom test fixture that includes authentication
 */
export const test = base.extend<CustomFixtures>({
  /**
   * Authenticated page fixture
   */
  authenticatedPage: async ({ page }, use) => {
    // Log in with default credentials
    await login(page);

    // Use the authenticated page
    await use(page);
  },
});

/**
 * Re-export expect from playwright test
 */
export { expect } from "@playwright/test";
