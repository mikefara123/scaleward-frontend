import { expect, test } from "./utils/test-setup";

const sampleTaskRoom = "Test signup";
const message = "Hello, world!";

test.describe("Chat Functionality", () => {
  test("chat trigger button should be visible on header", async ({
    authenticatedPage: page,
  }) => {
    await expect(page.getByTestId("chat-trigger-button")).toBeVisible();
  });

  test("chat sidebar should be visible when chat trigger button is clicked", async ({
    authenticatedPage: page,
  }) => {
    await page.getByTestId("chat-trigger-button").click();
    await expect(page.getByTestId("chat-tab")).toBeVisible();
  });

  test("send message", async ({ authenticatedPage: page }) => {
    await page.getByTestId("chat-trigger-button").click();
    await page.getByTestId("chat-input").fill(message);
    await page.getByTestId("chat-send-button").click();
    await expect(page.getByText(message)).toBeVisible();
  });

  test("chat sidebar should have a back button", async ({
    authenticatedPage: page,
  }) => {
    await page.getByTestId("chat-trigger-button").click();
    await page.getByTestId("chat-back-button").click();
    await expect(page.getByTestId("tasks-rooms")).toBeVisible();
  });

  test("chat sidebar should have a close button", async ({
    authenticatedPage: page,
  }) => {
    await page.getByTestId("chat-trigger-button").click();
    await page.getByTestId("chat-back-button").click();
    await expect(page.getByTestId("chat-close-button")).toBeVisible();
    await page.getByTestId("chat-close-button").click();
    await expect(page.getByTestId("chat-tab")).not.toBeVisible();
  });
});
