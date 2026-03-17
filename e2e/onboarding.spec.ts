import { test, expect } from "@playwright/test";

const testUser = {
  username: `e2e_${Date.now()}`,
  password: "TestPass123!",
  displayName: "E2E Tester",
  email: `e2e_${Date.now()}@test.com`,
};

test.describe.serial("Start Strong 90 - E2E", () => {
  test("landing page renders correctly", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Build confidence,")).toBeVisible();
    await expect(page.getByText("not just context.")).toBeVisible();
    await expect(page.getByText("Three phases. 90 days.")).toBeVisible();
  });

  test("register a new account and redirect to dashboard", async ({ page }) => {
    await page.goto("/register");
    await page.fill('[name="username"]', testUser.username);
    await page.fill('[name="password"]', testUser.password);
    await page.fill('[name="displayName"]', testUser.displayName);
    await page.fill('[name="email"]', testUser.email);
    await page.click('button:has-text("Create Account")');
    await page.waitForURL("**/dashboard", { timeout: 10000 });
    await expect(page.getByText(`Welcome back, ${testUser.displayName}`)).toBeVisible();
    await expect(page.getByText(/of 82 tasks complete/)).toBeVisible();
  });

  test("dashboard shows seeded milestones and phases", async ({ page }) => {
    await page.goto("/login");
    await page.fill('[name="username"]', testUser.username);
    await page.fill('[name="password"]', testUser.password);
    await page.click('button:has-text("Sign In")');
    await page.waitForURL("**/dashboard", { timeout: 10000 });
    await expect(page.getByText("Days 1–30")).toBeVisible();
    await expect(page.getByText("Days 31–60")).toBeVisible();
    await expect(page.getByText("Days 61–90")).toBeVisible();
  });

  test("plan page shows milestones with tasks", async ({ page }) => {
    await page.goto("/login");
    await page.fill('[name="username"]', testUser.username);
    await page.fill('[name="password"]', testUser.password);
    await page.click('button:has-text("Sign In")');
    await page.waitForURL("**/dashboard", { timeout: 10000 });
    await page.goto("/plan");
    await expect(page.getByText("Your Plan")).toBeVisible();
    await expect(page.getByText("Clarify expectations with your manager")).toBeVisible();
  });

  test("summary page renders correctly", async ({ page }) => {
    await page.goto("/login");
    await page.fill('[name="username"]', testUser.username);
    await page.fill('[name="password"]', testUser.password);
    await page.click('button:has-text("Sign In")');
    await page.waitForURL("**/dashboard", { timeout: 10000 });
    await page.goto("/summary");
    await expect(page.getByRole("heading", { name: "Summary" })).toBeVisible();
    await expect(page.getByText("Progress by Phase")).toBeVisible();
    await expect(page.getByText("Overall Progress")).toBeVisible();
  });

  test("forgot password page renders", async ({ page }) => {
    await page.goto("/forgot-password");
    await expect(page.getByText("Reset your password")).toBeVisible();
    await expect(page.locator('[name="usernameOrEmail"]')).toBeVisible();
    await expect(page.getByText("Send Reset Link")).toBeVisible();
  });

  test("login with remember me", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByText("Remember me")).toBeVisible();
    await expect(page.getByText("Forgot password?")).toBeVisible();
    await page.fill('[name="username"]', testUser.username);
    await page.fill('[name="password"]', testUser.password);
    // Check the remember me checkbox
    await page.locator('[name="rememberMe"]').click({ force: true });
    await page.click('button:has-text("Sign In")');
    await page.waitForURL("**/dashboard", { timeout: 10000 });
    await expect(page.getByRole("heading", { name: /Welcome back/ })).toBeVisible();
  });

  test("logout and login persistence", async ({ page }) => {
    await page.goto("/login");
    await page.fill('[name="username"]', testUser.username);
    await page.fill('[name="password"]', testUser.password);
    await page.click('button:has-text("Sign In")');
    await page.waitForURL("**/dashboard", { timeout: 10000 });

    // Open dropdown and sign out
    await page.getByText(testUser.displayName).first().click();
    await page.getByText("Sign Out").click();
    await page.waitForURL("**/login", { timeout: 10000 });

    // Login again
    await page.fill('[name="username"]', testUser.username);
    await page.fill('[name="password"]', testUser.password);
    await page.click('button:has-text("Sign In")');
    await page.waitForURL("**/dashboard", { timeout: 10000 });
    await expect(page.getByRole("heading", { name: /Welcome back/ })).toBeVisible();
  });
});
