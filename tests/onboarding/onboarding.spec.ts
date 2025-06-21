import { expect, test } from "@playwright/test";
import { test as authenticatedTest } from "../utils/test-setup";

test.describe("Onboarding - Main Page", () => {
  authenticatedTest.beforeEach(async ({ authenticatedPage }) => {
    await authenticatedPage.goto("/onboarding");
  });

  authenticatedTest(
    "should render onboarding page correctly",
    async ({ authenticatedPage }) => {
      // Check page title
      await expect(authenticatedPage).toHaveTitle(/Onboarding|Scaleward/);

      // Check main onboarding chat container is visible
      const chatContainer = authenticatedPage
        .locator('[data-testid="onboarding-chat-container"]')
        .first();
      await expect(chatContainer).toBeVisible();

      // Check onboarding status bar is present
      const statusBar = authenticatedPage
        .locator('[data-testid="onboarding-status-bar"]')
        .first();
      await expect(statusBar).toBeVisible();

      // Check header is present without project switch
      const header = authenticatedPage.locator("header").first();
      await expect(header).toBeVisible();
    }
  );

  authenticatedTest(
    "should display onboarding status information",
    async ({ authenticatedPage }) => {
      // Wait for status bar to load
      await authenticatedPage.waitForSelector(
        '[data-testid="onboarding-status-bar"]'
      );

      // Check if completion percentage is displayed
      const completionText = authenticatedPage
        .locator("text=/completion/i")
        .first();
      await expect(completionText).toBeVisible();

      // Check next recommended action is displayed
      const nextAction = authenticatedPage
        .locator('[data-testid="next-recommended-action"]')
        .first();
      await expect(nextAction).toBeVisible();
    }
  );

  authenticatedTest(
    "should handle chat interactions",
    async ({ authenticatedPage }) => {
      // Check chat input is present
      const chatInput = authenticatedPage
        .locator('[data-testid="chat-input"]')
        .first();
      await expect(chatInput).toBeVisible();
      await expect(chatInput).toBeEnabled();

      // Check send button is present
      const sendButton = authenticatedPage
        .locator('[data-testid="send-button"]')
        .first();
      await expect(sendButton).toBeVisible();

      // Test typing in chat input
      await chatInput.fill("Hello, I need help with setting up my project");
      await expect(chatInput).toHaveValue(
        "Hello, I need help with setting up my project"
      );
    }
  );

  authenticatedTest(
    "should show onboarding sidebar for main onboarding page",
    async ({ authenticatedPage }) => {
      // Check onboarding sidebar is visible only on main onboarding page
      const sidebar = authenticatedPage
        .locator('[data-testid="onboarding-sidebar"]')
        .first();
      await expect(sidebar).toBeVisible();
    }
  );

  authenticatedTest(
    "should handle navigation to sub-pages",
    async ({ authenticatedPage }) => {
      // Check navigation to source code page
      const sourceCodeLink = authenticatedPage
        .locator('a[href="/onboarding/source-code"]')
        .first();
      if (await sourceCodeLink.isVisible()) {
        await sourceCodeLink.click();
        await expect(authenticatedPage).toHaveURL(/\/onboarding\/source-code/);
        await authenticatedPage.goBack();
      }

      // Check navigation to payment method page
      const paymentLink = authenticatedPage
        .locator('a[href="/onboarding/payment-method"]')
        .first();
      if (await paymentLink.isVisible()) {
        await paymentLink.click();
        await expect(authenticatedPage).toHaveURL(
          /\/onboarding\/payment-method/
        );
      }
    }
  );

  authenticatedTest(
    "should handle onboarding dialogs",
    async ({ authenticatedPage }) => {
      // Check if update information dialog can be triggered
      const updateButton = authenticatedPage
        .locator('[data-testid="update-information-trigger"]')
        .first();
      if (await updateButton.isVisible()) {
        await updateButton.click();

        const dialog = authenticatedPage.locator('[role="dialog"]').first();
        await expect(dialog).toBeVisible();

        // Close dialog
        const closeButton = authenticatedPage
          .locator('[data-testid="dialog-close"]')
          .first();
        if (await closeButton.isVisible()) {
          await closeButton.click();
        } else {
          await authenticatedPage.keyboard.press("Escape");
        }
      }
    }
  );

  authenticatedTest(
    "should display project information when available",
    async ({ authenticatedPage }) => {
      // Wait for potential project information to load
      await authenticatedPage.waitForTimeout(2000);

      // Check if project name is displayed in status
      const projectInfo = authenticatedPage
        .locator('[data-testid="project-info"]')
        .first();
      if (await projectInfo.isVisible()) {
        await expect(projectInfo).toContainText(/project/i);
      }
    }
  );
});
