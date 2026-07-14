const { test, expect } = require("@playwright/test");
const Login = require("../pages/LoginPageBySdet");
const HomePage = require("../pages/HomePageBySdet");

test("test", async ({ page }) => {
  //Login
  const loginpage = new Login(page);
  await loginpage.gotoLoginPage();
  await loginpage.login("kirankumar.thota", "12345678");
  await page.waitForLoadState();

  //HomePage
  const homepage = new HomePage(page);
  await homepage.addProductToCart("Samsung galaxy s6");
  await homepage.gotoCart();
});
