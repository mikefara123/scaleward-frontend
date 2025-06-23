import { expect, test } from "@playwright/test";

test.describe("Onboarding - Simple Tests", () => {
  test("should redirect to login when not authenticated", async ({ page }) => {
    await page.goto("/onboarding");
    // Should redirect to login page
    await expect(page).toHaveURL(/\/login/);
    await expect(page).toHaveTitle(/Sign In|Scaleward/);
  });

  test("should have proper page structure on all onboarding routes", async ({
    page,
  }) => {
    const routes = [
      "/onboarding",
      "/onboarding/source-code",
      "/onboarding/payment-method",
    ];

    for (const route of routes) {
      await page.goto(route);

      // Should redirect to login for unauthenticated users
      await expect(page).toHaveURL(/\/login/);

      // Login page should load properly
      await expect(page.locator("body")).toBeVisible();
      await expect(page.getByLabel(/email/i)).toBeVisible();
    }
  });

  test("should handle direct navigation to onboarding sub-pages", async ({
    page,
  }) => {
    // Test source code page
    await page.goto("/onboarding/source-code", { timeout: 15000 });
    await expect(page).toHaveURL(/\/login/);

    // Test payment method page with longer timeout
    await page.goto("/onboarding/payment-method", { timeout: 20000 });
    await expect(page).toHaveURL(/\/login/);

    // All should redirect to login consistently
    await expect(page).toHaveTitle(/Sign In|Scaleward/);
  });

  test("should maintain consistent branding across redirects", async ({
    page,
  }) => {
    await page.goto("/onboarding");

    // Check that we're redirected to login with proper branding
    await expect(page).toHaveURL(/\/login/);
    await expect(page).toHaveTitle(/Sign In|Scaleward/);

    // Check that basic login elements are present
    const emailInput = page.getByLabel(/email/i);
    const sendButton = page.getByRole("button", { name: /send/i });

    await expect(emailInput).toBeVisible();
    await expect(sendButton).toBeVisible();
  });
});
