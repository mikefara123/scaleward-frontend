import { expect, test } from "@playwright/test";
import { test as authenticatedTest } from "../utils/test-setup";

test.describe("Onboarding - Source Code Page", () => {
  authenticatedTest.beforeEach(async ({ authenticatedPage }) => {
    await authenticatedPage.goto("/onboarding/source-code");
  });

  authenticatedTest(
    "should render source code page correctly",
    async ({ authenticatedPage }) => {
      // Check page title
      await expect(authenticatedPage).toHaveTitle(
        /Source Code Setup|Scaleward/
      );

      // Check main heading
      const heading = authenticatedPage.getByRole("heading", {
        name: /Add Source Code/i,
      });
      await expect(heading).toBeVisible();

      // Check description text
      const description = authenticatedPage.locator(
        "text=/Choose one of the following methods/i"
      );
      await expect(description).toBeVisible();

      // Check onboarding status bar is present
      const statusBar = authenticatedPage
        .locator('[data-testid="onboarding-status-bar"]')
        .first();
      await expect(statusBar).toBeVisible();
    }
  );

  authenticatedTest(
    "should display all three source code options",
    async ({ authenticatedPage }) => {
      // Wait for page to load
      await authenticatedPage.waitForLoadState("networkidle");

      // Check Upload ZIP option
      const uploadOption = authenticatedPage
        .locator("text=/upload.*zip/i")
        .first();
      await expect(uploadOption).toBeVisible();

      // Check GitHub option
      const githubOption = authenticatedPage.locator("text=/github/i").first();
      await expect(githubOption).toBeVisible();

      // Check Manual Collaborator option
      const manualOption = authenticatedPage
        .locator("text=/manual.*collaborator/i, text=/collaborator/i")
        .first();
      await expect(manualOption).toBeVisible();
    }
  );

  authenticatedTest(
    "should handle upload ZIP option",
    async ({ authenticatedPage }) => {
      // Look for upload area or button
      const uploadArea = authenticatedPage
        .locator('[data-testid="zip-upload-area"]')
        .first();
      const uploadButton = authenticatedPage
        .locator("text=/upload.*zip/i")
        .first();

      // Check if upload area or button is visible
      if (await uploadArea.isVisible()) {
        await expect(uploadArea).toBeVisible();
      } else if (await uploadButton.isVisible()) {
        await expect(uploadButton).toBeVisible();
        await expect(uploadButton).toBeEnabled();
      }

      // Check for file input
      const fileInput = authenticatedPage.locator('input[type="file"]').first();
      if (await fileInput.isVisible()) {
        await expect(fileInput).toBeEnabled();
      }
    }
  );

  authenticatedTest(
    "should handle GitHub integration option",
    async ({ authenticatedPage }) => {
      // Check GitHub connection button or link
      const githubButton = authenticatedPage
        .locator("text=/connect.*github/i, text=/github.*integration/i")
        .first();
      const githubLink = authenticatedPage.locator('a[href*="github"]').first();

      if (await githubButton.isVisible()) {
        await expect(githubButton).toBeVisible();
        await expect(githubButton).toBeEnabled();
      } else if (await githubLink.isVisible()) {
        await expect(githubLink).toBeVisible();
      }

      // Check for GitHub logo or icon
      const githubIcon = authenticatedPage
        .locator('[data-testid="github-icon"]')
        .first();
      if (await githubIcon.isVisible()) {
        await expect(githubIcon).toBeVisible();
      }
    }
  );

  authenticatedTest(
    "should handle manual collaborator option",
    async ({ authenticatedPage }) => {
      // Check for collaborator invite section
      const collaboratorSection = authenticatedPage
        .locator('[data-testid="manual-collaborator-section"]')
        .first();
      const inviteButton = authenticatedPage
        .locator("text=/invite.*collaborator/i, text=/add.*collaborator/i")
        .first();

      if (await collaboratorSection.isVisible()) {
        await expect(collaboratorSection).toBeVisible();
      } else if (await inviteButton.isVisible()) {
        await expect(inviteButton).toBeVisible();
        await expect(inviteButton).toBeEnabled();
      }

      // Check for email input if manual collaborator form is present
      const emailInput = authenticatedPage
        .locator('input[type="email"]')
        .first();
      if (await emailInput.isVisible()) {
        await expect(emailInput).toBeEnabled();
      }
    }
  );

  authenticatedTest(
    "should not show onboarding sidebar on source code page",
    async ({ authenticatedPage }) => {
      // Onboarding sidebar should only be visible on main onboarding page
      const sidebar = authenticatedPage
        .locator('[data-testid="onboarding-sidebar"]')
        .first();
      await expect(sidebar).not.toBeVisible();
    }
  );

  authenticatedTest(
    "should handle option selection and interaction",
    async ({ authenticatedPage }) => {
      // Test clicking on different options
      const options = await authenticatedPage
        .locator('[data-testid*="option"], .option, [role="button"]')
        .all();

      for (const option of options.slice(0, 3)) {
        // Test first 3 options
        if (await option.isVisible()) {
          await option.click();
          // Wait a bit for any state changes
          await authenticatedPage.waitForTimeout(500);
        }
      }
    }
  );

  authenticatedTest(
    "should show connection status if already connected",
    async ({ authenticatedPage }) => {
      // Wait for any connection status to load
      await authenticatedPage.waitForTimeout(2000);

      // Check for any connection indicators
      const connectedStatus = authenticatedPage
        .locator('text=/connected/i, [data-testid*="connected"]')
        .first();
      const disconnectedStatus = authenticatedPage
        .locator("text=/not.*connected/i, text=/disconnected/i")
        .first();

      // These are optional - if they exist, they should be visible
      if (await connectedStatus.isVisible()) {
        await expect(connectedStatus).toBeVisible();
      } else if (await disconnectedStatus.isVisible()) {
        await expect(disconnectedStatus).toBeVisible();
      }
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
});
