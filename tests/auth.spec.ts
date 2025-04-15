import { expect, test } from "@playwright/test";

const buttonText = "Send OTP";
const emailInputLabel = "Email";

test.describe("Authentication", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("should render login page correctly", async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/EZPZ/);

    // Check main heading
    const heading = page.getByRole("heading", { name: /Welcome to EZPZ/i });
    await expect(heading).toBeVisible();

    // Check email input field
    const emailInput = page.getByLabel(emailInputLabel);
    await expect(emailInput).toBeVisible();
    await expect(emailInput).toBeEnabled();

    // Check continue button
    const continueButton = page.getByRole("button", { name: buttonText });
    await expect(continueButton).toBeVisible();
    await expect(continueButton).toBeEnabled();
  });

  test("should handle email validation", async ({ page }) => {
    const emailInput = page.getByLabel(emailInputLabel);
    const continueButton = page.getByRole("button", { name: buttonText });

    // Test empty email
    await continueButton.click();
    await expect(page.getByText(/email is required/i)).toBeVisible();

    // Test invalid email format
    await emailInput.fill("invalid-email");
    await continueButton.click();
    await expect(page.getByText(/invalid email address/i)).toBeVisible();

    // Test valid email
    await emailInput.fill("test@example.com");
    await continueButton.click();

    // to have Verify your OTP in the page title
    await expect(page.getByText(/Verify your OTP/i)).toBeVisible();
  });

  test("should handle button states correctly", async ({ page }) => {
    const emailInput = page.getByLabel(emailInputLabel);
    const continueButton = page.getByRole("button", { name: buttonText });

    // Initial state
    await expect(continueButton).toBeEnabled();
    await expect(continueButton).not.toBeDisabled();

    // Fill email and click
    await emailInput.fill("test@example.com");
    await continueButton.click();
  });

  test("should handle Login and verify OTP successfully", async ({ page }) => {
    const emailInput = page.getByLabel(emailInputLabel);
    const continueButton = page.getByRole("button", { name: buttonText });
    const verifyButton = page.getByRole("button", { name: "Verify" });

    await emailInput.fill("test@example.com");
    await continueButton.click();

    // to have Verify your OTP in the page title
    await expect(page.getByText(/Verify your OTP/i)).toBeVisible();

    await verifyButton.click();

    await expect(page.getByText("No Project Selected")).toBeVisible();
  });
});
