const { test, expect } = require("@playwright/test");
const LoginPage = require("../pages/loginPage");
const Homepage = require("../pages/homepage");

test(" Login to application using POM", async ({ page }) => {
  await page.goto("https://freelance-learn-automation.vercel.app/login");
  const loginpage = new LoginPage(page);
  await loginpage.loginapplication();
  const homepage = new Homepage(page);
  await homepage.verifyCartOption();
  await homepage.logoutfromapplication();
  await loginpage.VerifyCart();
});
