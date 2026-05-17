const { test, expect } = require("@playwright/test");

test("Page Playwright Test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");
  const email = "practicepaper@gmail.com";
  const password = "Practice@123";
  const products = page.locator(".card-body");
  const productName = "ZARA COAT 3";

  await page.getByPlaceholder("email@example.com").fill(email);
  await page.getByPlaceholder("enter your passsword").fill(password);
  await page.getByRole("button", { name: "Login" }).click();

  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();

  await page
    .locator(".card-body")
    .filter({ hasText: "ZARA COAT 3" })
    .getByRole("button", { name: "Add to Cart" })
    .click();

  await page
    .getByRole("listitem")
    .getByRole("button", { name: "Cart" })
    .click();

  await page.locator("div li").first().waitFor();
  await expect(page.getByText("ZARA COAT 3")).toBeVisible();

  await page.getByRole("button", { name: "Checkout" }).click();

  await page
    .getByPlaceholder("Select Country")
    .pressSequentially("ind", { delay: 150 });
  await page.getByRole("button", { name: "India" }).nth(1).click();
  await page.getByText("PLACE ORDER").click();
  //await page.screenshot({ path: "screenshot.png" });
  await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});

test.only("Visual representation", async ({ page }) => {
  await page.goto("https://www.google.com/");
  expect(await page.screenshot()).toMatchSnapshot("google.png");
});
