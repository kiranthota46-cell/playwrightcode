const { test, expect } = require("@playwright/test");

test("First Playwright test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const username = page.locator("#username");
  const password = page.locator("#password");
  const signIn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await username.fill("rahulshetty.com");
  await password.fill("rahul123");
  await signIn.click();
  //Incorrect user name and password
  console.log(await page.locator("[style*='block']").textContent());
  //Assertion
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");
  await username.fill("rahulshettyacademy");
  await password.fill("Learning@830$3mK2");
  await signIn.click();
  console.log(await cardTitles.nth(0).textContent());
  console.log(await cardTitles.allTextContents());
});

/*test("Page Playwright Test", async ({ page }) => {
  await page.goto("https://www.google.com/");
  const title = await page.title();
  console.log(title);
  await expect(page).toHaveTitle("Google");
});*/

test("Last Playwright test", async ({ page }) => {
  const username = page.locator("#username");
  const password = page.locator("#password");
  const signIn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");
  const documentLink = page.locator("[href*='documents-request']");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await username.fill("rahulshettyacademy");
  await password.fill("Learning@830$3mK2");
  const dropDown = page.locator("select.form-control");
  await dropDown.selectOption("Consultant");
  await page.locator(".radiotextsty").last().click();
  await page.locator("#okayBtn").click();
  await expect(await page.locator(".radiotextsty").last()).toBeChecked();
  page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  await expect(documentLink).toHaveAttribute("class", "blinkingText");
});

test.only("new Playwright test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentLink = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    documentLink.click(),
  ]);
  const text = await newPage.locator(".red").textContent();
  console.log(text);
  const array = text.split("@");
  const domain = array[1].split(" ")[0];
  console.log(domain);
  page.locator("#username").inputValue(domain);
});
