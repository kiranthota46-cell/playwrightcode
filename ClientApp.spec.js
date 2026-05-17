const { test, expect } = require("@playwright/test");

test("Page Playwright Test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client");
  const email = "practicepaper@gmail.com";
  const password = "Practice@123";
  const products = page.locator(".card-body");
  const productName = "ZARA COAT 3";
  await page.locator("#userEmail").fill(email);
  await page.locator("#userPassword").fill(password);
  await page.locator(".btn").click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();
  const allElements = await page.locator(".card-body b").allTextContents();
  console.log(allElements);
  const count = await products.count();
  for (let i = 0; i < count; ++i) {
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      //add to cart
      await products.nth(i).locator("text= Add To Cart").click();
      break;
    }
  }
  await page.locator("[routerlink*='cart']").click();
  await page.locator("div li").first().waitFor();
  const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
  expect(bool).toBeTruthy();
  await page.locator("text=Checkout").click();
  await page
    .getByPlaceholder("Select Country")
    .pressSequentially("ind", { delay: 150 });
  const dropDown = page.locator(".ta-results");
  await dropDown.waitFor();
  const options = await dropDown.locator("button").count();
  for (let i = 0; i < options; ++i) {
    const text = await dropDown.locator("button").nth(i).textContent();
    if (text === " India") {
      await dropDown.locator("button").nth(i).click();
      break;
    }
  }
  expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
  await page.locator(".btnn").click();
  const thanks = await page.locator(".hero-primary").textContent();
  console.log(thanks);
  const orderId = await page.locator("label.ng-star-inserted").textContent();
  console.log(orderId);

  await page.locator("button[routerlink*='myorders']").click();
  await page.locator("tbody").waitFor();
  const rows = page.locator("tbody tr");

  for (let i = 0; i < (await rows.count()); ++i) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();
    if (orderId.includes(rowOrderId)) {
      await rows.nth(i).locator(".btn").first().click();
      break;
    }
  }
  const orderDetails = await page.locator(".col-text").textContent();
  expect(orderId.includes(orderDetails)).toBeTruthy();
});
