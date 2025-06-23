import { expect, test } from "@playwright/test";

const buttonText = "Send OTP";
const emailInputLabel = "Email";
const email = "project_manager_fe@ezpz.com";

test.describe("Authentication", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("should render login page correctly", async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/Sign In|Scaleward/);

    // Check main heading
    const heading = page.getByRole("heading", { name: /Welcome to|Sign In/i });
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
    await emailInput.fill(email);
    await continueButton.click();

    // Wait for and check OTP verification step
    await expect(page.getByText(/Verify your OTP/i)).toBeVisible({
      timeout: 10000,
    });
  });

  test("should handle button states correctly", async ({ page }) => {
    const emailInput = page.getByLabel(emailInputLabel);
    const continueButton = page.getByRole("button", { name: buttonText });

    // Initial state
    await expect(continueButton).toBeEnabled();
    await expect(continueButton).not.toBeDisabled();

    // Fill email and click
    await emailInput.fill(email);
    await continueButton.click();
  });

  test("should handle Login and verify OTP successfully", async ({ page }) => {
    const emailInput = page.getByLabel(emailInputLabel);
    const continueButton = page.getByRole("button", { name: buttonText });

    await emailInput.fill(email);
    await continueButton.click();

    // Wait for OTP verification step
    await expect(page.getByText(/Verify your OTP/i)).toBeVisible({
      timeout: 10000,
    });

    // Get verify button after OTP form loads
    const verifyButton = page.getByRole("button", { name: "Verify" });
    await verifyButton.click();

    // Optional: Check if redirected to dashboard or login is successful
    // await page.waitForURL("/", { timeout: 15000 });
  });
});
