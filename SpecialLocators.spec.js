import { test, expect } from "@playwright/test";
import { text } from "stream/consumers";

test("Special Playwright Test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page.getByLabel("Check me out if you Love IceCreams!").click();
  //await page.getByText("Check me out if you Love IceCreams!").click();
  //await page.getByLabel("Gender").selectOption("Male");
  await page.getByText("Gender").selectOption("Female");
  //await page.getByLabel("Employed").check();
  // await page.getByText("Employed").click();
  await page.getByRole("radio", { name: "Employed" }).click();
  await page.getByPlaceholder("Password").fill("abc123");
  //await page.getByRole("button", { name: "Submit" }).click();
  await page.getByText("Submit").click();
  await page
    .getByText("Success! The Form has been submitted successfully!.")
    .isVisible();
  await page.getByRole("link", { name: "Shop" }).click();
  await page
    .locator("app-card")
    .filter({ hasText: "Nokia Edge" })
    .getByRole("button")
    .click();
});
