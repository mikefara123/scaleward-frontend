import { test as base, Page } from "@playwright/test";
import { login } from "./auth";

// Define the type for our custom fixtures
type CustomFixtures = {
  authenticatedPage: Page;
  projectManagerPage: Page;
  developerPage: Page;
  clientPage: Page;
};

/**
 * Custom test fixture that includes authentication
 */
export const test = base.extend<CustomFixtures>({
  /**
   * Authenticated page fixture (defaults to project manager)
   */
  authenticatedPage: async ({ page }, use) => {
    // Log in with default credentials (project manager)
    await login(page, "project_manager");

    // Use the authenticated page
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(page);
  },

  /**
   * Project manager authenticated page fixture
   */
  projectManagerPage: async ({ page }, use) => {
    // Log in as project manager
    await login(page, "project_manager");

    // Use the authenticated page
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(page);
  },

  /**
   * Developer authenticated page fixture
   */
  developerPage: async ({ page }, use) => {
    // Log in as developer
    await login(page, "developer");

    // Use the authenticated page
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(page);
  },

  /**
   * Client authenticated page fixture
   */
  clientPage: async ({ page }, use) => {
    // Log in as client
    await login(page, "client");

    // Use the authenticated page
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(page);
  },
});

/**
 * Re-export expect from playwright test and auth utilities
 */
export { expect } from "@playwright/test";
export { USER_EMAILS } from "./auth";
export type { UserType } from "./auth";
