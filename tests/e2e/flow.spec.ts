import { test, expect } from "@playwright/test";

test.describe("SkillProof AI Flow", () => {
  test("generates mission and switches tabs", async ({ page }) => {
    await page.goto("/");
    
    // Check main title
    await expect(page.locator("h1")).toHaveText("SkillProof AI");
    
    // Check tabs
    await expect(page.locator("nav button", { hasText: "Mission" })).toBeVisible();
    await expect(page.locator("nav button", { hasText: "Proof Lab" })).toBeVisible();
    
    // Click Generate Mission
    await page.click("button:has-text('Generate mission')");
    
    // Switch to Proof Lab
    await page.click("button:has-text('Proof Lab')");
    
    // Verify Proof Lab is active
    await expect(page.locator("h2", { hasText: "evidence readiness" })).toBeVisible();
    
    // Run Validation
    await page.click("button:has-text('Run validation')");
    
    // Should see validation text
    await expect(page.locator(".validation-report")).toBeVisible({ timeout: 10000 });
  });
});
