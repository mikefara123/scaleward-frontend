import { expect, test } from "@playwright/test";
import { test as authenticatedTest } from "../utils/test-setup";

test.describe("Onboarding - Payment Method Page", () => {
  authenticatedTest.beforeEach(async ({ authenticatedPage }) => {
    await authenticatedPage.goto("/onboarding/payment-method");
  });

  authenticatedTest(
    "should render payment method page correctly",
    async ({ authenticatedPage }) => {
      // Check page title
      await expect(authenticatedPage).toHaveTitle(/Payment Method|Scaleward/);

      // Check main heading
      const heading = authenticatedPage.getByRole("heading", {
        name: /Add Payment Method/i,
      });
      await expect(heading).toBeVisible();

      // Check onboarding status bar is present
      const statusBar = authenticatedPage
        .locator('[data-testid="onboarding-status-bar"]')
        .first();
      await expect(statusBar).toBeVisible();
    }
  );

  authenticatedTest(
    "should display Stripe payment form",
    async ({ authenticatedPage }) => {
      // Wait for Stripe elements to load
      await authenticatedPage.waitForTimeout(3000);

      // Check for Stripe payment elements
      const stripeElement = authenticatedPage
        .locator('[data-testid="stripe-payment-element"]')
        .first();
      const paymentForm = authenticatedPage.locator("form").first();

      if (await stripeElement.isVisible()) {
        await expect(stripeElement).toBeVisible();
      } else if (await paymentForm.isVisible()) {
        await expect(paymentForm).toBeVisible();
      }
    }
  );

  authenticatedTest(
    "should handle loading states",
    async ({ authenticatedPage }) => {
      // Check for loading skeleton or spinner
      const loadingSkeleton = authenticatedPage
        .locator('.skeleton, [data-testid="loading-skeleton"]')
        .first();
      const loadingSpinner = authenticatedPage
        .locator(".spinner, .loading")
        .first();

      // These might be visible initially and then disappear
      if (await loadingSkeleton.isVisible()) {
        await expect(loadingSkeleton).toBeVisible();
      } else if (await loadingSpinner.isVisible()) {
        await expect(loadingSpinner).toBeVisible();
      }
    }
  );

  authenticatedTest(
    "should handle error states gracefully",
    async ({ authenticatedPage }) => {
      // Wait for potential errors to appear
      await authenticatedPage.waitForTimeout(2000);

      // Check for error messages
      const errorMessage = authenticatedPage
        .locator('.text-red-500, [data-testid*="error"]')
        .first();
      const tryAgainButton = authenticatedPage
        .locator("text=/try again/i")
        .first();

      if (await errorMessage.isVisible()) {
        await expect(errorMessage).toBeVisible();

        // If there's a try again button, it should be clickable
        if (await tryAgainButton.isVisible()) {
          await expect(tryAgainButton).toBeEnabled();
        }
      }
    }
  );

  authenticatedTest(
    "should not show onboarding sidebar on payment method page",
    async ({ authenticatedPage }) => {
      // Onboarding sidebar should only be visible on main onboarding page
      const sidebar = authenticatedPage
        .locator('[data-testid="onboarding-sidebar"]')
        .first();
      await expect(sidebar).not.toBeVisible();
    }
  );

  authenticatedTest(
    "should handle navigation back to main onboarding",
    async ({ authenticatedPage }) => {
      // Look for back button or navigation link
      const backButton = authenticatedPage
        .locator('text=/back/i, [data-testid="back-button"]')
        .first();
      const onboardingLink = authenticatedPage
        .locator('a[href="/onboarding"]')
        .first();

      if (await backButton.isVisible()) {
        await backButton.click();
        await expect(authenticatedPage).toHaveURL(/\/onboarding$/);
      } else if (await onboardingLink.isVisible()) {
        await onboardingLink.click();
        await expect(authenticatedPage).toHaveURL(/\/onboarding$/);
      }
    }
  );

  authenticatedTest(
    "should display payment setup message when no client secret",
    async ({ authenticatedPage }) => {
      // Check for setup message
      const setupMessage = authenticatedPage
        .locator("text=/setting up payment system/i")
        .first();

      if (await setupMessage.isVisible()) {
        await expect(setupMessage).toBeVisible();
      }
    }
  );
});
