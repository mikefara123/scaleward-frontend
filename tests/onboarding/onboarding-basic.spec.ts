import { expect, test } from "@playwright/test";

test.describe("Onboarding - Basic Tests (No Auth Required)", () => {
  test("should redirect unauthenticated users to login from onboarding pages", async ({
    page,
  }) => {
    // Test main onboarding page
    await page.goto("/onboarding");
    await expect(page).toHaveURL(/\/login/);

    // Test source code page
    await page.goto("/onboarding/source-code");
    await expect(page).toHaveURL(/\/login/);

    // Test payment method page
    await page.goto("/onboarding/payment-method");
    await expect(page).toHaveURL(/\/login/);
  });

  test("should display login page correctly when accessing onboarding", async ({
    page,
  }) => {
    await page.goto("/onboarding");

    // Should be redirected to login
    await expect(page).toHaveURL(/\/login/);

    // Should show login page elements
    await expect(page).toHaveTitle(/Sign In|Scaleward/);

    // Check for email input
    const emailInput = page.getByLabel(/email/i);
    await expect(emailInput).toBeVisible();

    // Check for send OTP button
    const sendButton = page.getByRole("button", { name: /send/i });
    await expect(sendButton).toBeVisible();
  });

  test("should maintain proper routing structure", async ({ page }) => {
    // Test that the routes exist and redirect properly
    const routes = [
      "/onboarding",
      "/onboarding/source-code",
      "/onboarding/payment-method",
    ];

    for (const route of routes) {
      await page.goto(route);

      // Should redirect to login for unauthenticated users
      await expect(page).toHaveURL(/\/login/);

      // Login page should load without errors
      await expect(page.locator("body")).toBeVisible();
    }
  });
});
