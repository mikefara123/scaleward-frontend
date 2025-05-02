import { expect, test } from "../utils/test-setup";

/**
 * Example of using authenticatedPage fixture
 */
test("authenticated user can see dashboard", async ({
  authenticatedPage: page,
}) => {
  // The page is already authenticated via the fixture

  // Check for dashboard elements
  await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();

  // Test other authenticated-only functionality
  await expect(page.getByTestId("user-profile")).toBeVisible();
});

/**
 * Example of using multiple tests with authentication
 */
test.describe("Authenticated features", () => {
  test("user can access projects", async ({ authenticatedPage: page }) => {
    // Navigate to projects page
    await page.getByRole("link", { name: /projects/i }).click();

    // Verify projects page is loaded
    await expect(page).toHaveURL(/.*\/projects/);
    await expect(
      page.getByRole("heading", { name: /projects/i })
    ).toBeVisible();
  });

  test("user can access tasks", async ({ authenticatedPage: page }) => {
    // Navigate to tasks page
    await page.getByRole("link", { name: /tasks/i }).click();

    // Verify tasks page is loaded
    await expect(page).toHaveURL(/.*\/tasks/);
    await expect(page.getByRole("heading", { name: /tasks/i })).toBeVisible();
  });
});
