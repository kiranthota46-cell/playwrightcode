const { test, expect } = require("@playwright/test");
test("amazon", async ({ page }) => {
  await page.goto("https://www.amazon.com/");
  const search = await page.locator("#twotabsearchtextbox");
  await page.locator("img[alt='Trackers']").click();
  await page.locator("#a-autoid-5-announce").first().waitFor();
  const watch = page.locator("#ac5924f5-6c5c-4d67-a982-b64566edaf28");
  await watch.getByRole("button", { name: "Add to cart" }).click();
  await page.locator("#nav-cart-text-container").click();
  await page.getByText("Proceed to checkout").click();
  //   await search.fill("I phone 15");
  //   await page.keyboard.press("Enter");
  //   await page.locator("#a-autoid-1-announce").first().waitFor();
  //   await page.locator("#a-autoid-1-announce").click();
  //   await page.locator("#contextualIngressPt").click();

  // const laptopName = await page.getByText("ThinkPad E16 Gen 2 Business Laptop Computer",);
  //await name.getByRole("button", { name: "submit.addToCart" }).click();
});

test.only("Flipkart", async ({ page, context }) => {
  await page.goto("https://www.flipkart.com/");
  await page
    .locator("input.nw1UBF.v1zwn25")
    .filter({ visible: true })
    .fill("Iphone");
  await page.keyboard.press("Enter");
  const results = await page.locator("._Omnvo").textContent();
  console.log(results);
  const text = results.split(" ");
  console.log(text[1]);
  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    page.locator(".jIjQ8S").first().click(),
  ]);
  await newPage.waitForLoadState("networkidle");
  const color = await newPage.getByText("Selected Color:").textContent();
  console.log(color);
  await page.locator(".v_7pKG").click();
});
