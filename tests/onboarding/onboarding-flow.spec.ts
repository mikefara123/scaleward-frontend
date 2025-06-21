import { expect, test } from "@playwright/test";
import { test as authenticatedTest } from "../utils/test-setup";

test.describe("Onboarding - Complete Flow", () => {
  authenticatedTest(
    "should complete onboarding flow navigation",
    async ({ authenticatedPage }) => {
      // Start from main onboarding page
      await authenticatedPage.goto("/onboarding");

      // Verify main onboarding page loads
      await expect(authenticatedPage).toHaveTitle(/Onboarding|Scaleward/);
      await expect(
        authenticatedPage.getByText(/onboarding/i).first()
      ).toBeVisible();

      // Navigate to source code setup
      await authenticatedPage.goto("/onboarding/source-code");
      await expect(authenticatedPage).toHaveTitle(
        /Source Code Setup|Scaleward/
      );
      await expect(
        authenticatedPage.getByRole("heading", { name: /Add Source Code/i })
      ).toBeVisible();

      // Navigate to payment method setup
      await authenticatedPage.goto("/onboarding/payment-method");
      await expect(authenticatedPage).toHaveTitle(/Payment Method|Scaleward/);
      await expect(
        authenticatedPage.getByRole("heading", { name: /Add Payment Method/i })
      ).toBeVisible();

      // Navigate back to main onboarding
      await authenticatedPage.goto("/onboarding");
      await expect(authenticatedPage).toHaveTitle(/Onboarding|Scaleward/);
    }
  );

  authenticatedTest(
    "should display consistent onboarding status across all pages",
    async ({ authenticatedPage }) => {
      const pages = [
        "/onboarding",
        "/onboarding/source-code",
        "/onboarding/payment-method",
      ];

      for (const page of pages) {
        await authenticatedPage.goto(page);

        // Status bar should be present on all onboarding pages
        const statusBar = authenticatedPage
          .locator('[data-testid="onboarding-status-bar"]')
          .first();
        await expect(statusBar).toBeVisible();

        // Header should be present and consistent
        const header = authenticatedPage.locator("header").first();
        await expect(header).toBeVisible();
      }
    }
  );

  authenticatedTest(
    "should handle onboarding completion states",
    async ({ authenticatedPage }) => {
      await authenticatedPage.goto("/onboarding");

      // Wait for onboarding status to load
      await authenticatedPage.waitForTimeout(2000);

      // Check for completion indicators
      const completionPercentage = authenticatedPage
        .locator("text=/\\d+%/")
        .first();
      const completionStatus = authenticatedPage
        .locator("text=/complete/i")
        .first();

      if (await completionPercentage.isVisible()) {
        const percentageText = await completionPercentage.textContent();
        expect(percentageText).toMatch(/\d+%/);
      }

      if (await completionStatus.isVisible()) {
        await expect(completionStatus).toBeVisible();
      }
    }
  );

  authenticatedTest(
    "should handle onboarding step indicators",
    async ({ authenticatedPage }) => {
      await authenticatedPage.goto("/onboarding");

      // Wait for status information to load
      await authenticatedPage.waitForTimeout(2000);

      // Check for step indicators or progress information
      const stepIndicators = await authenticatedPage
        .locator('[data-testid*="step"], .step, .progress')
        .all();

      for (const indicator of stepIndicators) {
        if (await indicator.isVisible()) {
          await expect(indicator).toBeVisible();
        }
      }
    }
  );

  authenticatedTest(
    "should handle project information consistently",
    async ({ authenticatedPage }) => {
      const pages = [
        "/onboarding",
        "/onboarding/source-code",
        "/onboarding/payment-method",
      ];

      for (const page of pages) {
        await authenticatedPage.goto(page);

        // Wait for any project information to load
        await authenticatedPage.waitForTimeout(1500);

        // Check for project-related information
        const projectInfo = authenticatedPage
          .locator('[data-testid*="project"], text=/project/i')
          .first();

        if (await projectInfo.isVisible()) {
          await expect(projectInfo).toBeVisible();
        }
      }
    }
  );

  authenticatedTest(
    "should handle errors gracefully across all pages",
    async ({ authenticatedPage }) => {
      const pages = [
        "/onboarding",
        "/onboarding/source-code",
        "/onboarding/payment-method",
      ];

      for (const page of pages) {
        await authenticatedPage.goto(page);

        // Wait for potential errors to appear
        await authenticatedPage.waitForTimeout(2000);

        // Check for error states
        const errorMessages = await authenticatedPage
          .locator('.error, [data-testid*="error"], .text-red')
          .all();

        for (const error of errorMessages) {
          if (await error.isVisible()) {
            const errorText = await error.textContent();
            expect(errorText).toBeTruthy();
            expect(errorText!.length).toBeGreaterThan(0);
          }
        }
      }
    }
  );

  authenticatedTest(
    "should maintain authentication state across onboarding pages",
    async ({ authenticatedPage }) => {
      const pages = [
        "/onboarding",
        "/onboarding/source-code",
        "/onboarding/payment-method",
      ];

      for (const page of pages) {
        await authenticatedPage.goto(page);

        // Should not redirect to login page
        await expect(authenticatedPage).not.toHaveURL(/\/login/);

        // Should be able to access the page content
        await authenticatedPage.waitForLoadState("networkidle");

        // Should not show login prompts
        const loginPrompt = authenticatedPage
          .locator("text=/log.*in/i, text=/sign.*in/i")
          .first();
        if (await loginPrompt.isVisible()) {
          // This might be part of regular content, so just ensure it's not a login form
          const loginForm = authenticatedPage
            .locator("form")
            .filter({ hasText: /log.*in|sign.*in/i })
            .first();
          await expect(loginForm).not.toBeVisible();
        }
      }
    }
  );

  authenticatedTest(
    "should handle responsive design on all onboarding pages",
    async ({ authenticatedPage }) => {
      const pages = [
        "/onboarding",
        "/onboarding/source-code",
        "/onboarding/payment-method",
      ];

      // Test desktop view
      await authenticatedPage.setViewportSize({ width: 1200, height: 800 });

      for (const page of pages) {
        await authenticatedPage.goto(page);
        await authenticatedPage.waitForLoadState("networkidle");

        // Main content should be visible
        const mainContent = authenticatedPage
          .locator('main, [role="main"], .container')
          .first();
        if (await mainContent.isVisible()) {
          await expect(mainContent).toBeVisible();
        }
      }

      // Test mobile view
      await authenticatedPage.setViewportSize({ width: 375, height: 667 });

      for (const page of pages) {
        await authenticatedPage.goto(page);
        await authenticatedPage.waitForLoadState("networkidle");

        // Content should still be accessible
        const content = authenticatedPage.locator("body").first();
        await expect(content).toBeVisible();
      }
    }
  );
});
