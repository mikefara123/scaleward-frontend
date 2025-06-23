import { Page } from "@playwright/test";

/**
 * Login to the application using email
 * @param page - Playwright page object
 * @param email - User email to login with
 */
export async function login(
  page: Page,
  email: string = "project_manager_fe@ezpz.com"
): Promise<void> {
  // Navigate to login page
  await page.goto("/login");

  // Fill email and send OTP
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Send OTP" }).click();

  // Wait for OTP form to appear
  await page.waitForSelector("text=/Verify your OTP/i", { timeout: 10000 });

  // Click verify button (since we're in test environment, OTP verification might be auto-passed)
  await page.getByRole("button", { name: "Verify" }).click();

  // Wait for navigation to complete and dashboard to be visible
  await page.waitForURL("/", { timeout: 15000 });

  // select Felixin-website project (with error handling)
  try {
    await page.getByTestId("project-switch-trigger").click();
    await page.getByText("Felixin-website").click();
  } catch (error) {
    // Project selection might not be required or available, continue
    console.log("Project selection not available or not required");
  }
}

/**
 * Create a test setup function that handles authentication
 * @param email - User email to login with
 */
export function withAuthentication(email?: string) {
  return async ({ page }: { page: Page }) => {
    await login(page, email);
  };
}
