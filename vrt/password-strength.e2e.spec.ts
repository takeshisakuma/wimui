import { test, expect } from "@playwright/test";
import { waitForStoryReady } from "./story-ready";

/** PasswordStrength は、入力が止まってから、変わった強さを告げること（T457）。以前は何も伝えていなかった。 */
const url = "/iframe.html?id=components-basic-inputs-passwordstrength--with-password-input&viewMode=story&globals=locale:en";

test("PasswordStrength: the meter follows the input, and the new strength is announced after typing", async ({ page }) => {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForStoryReady(page);
  const root = page.locator("#storybook-root");
  const meter = root.getByRole("meter", { name: "Password strength" });
  const status = root.locator(".wim-password-strength").getByRole("status");
  await expect(status).toHaveText("");

  await root.locator("#password-input").pressSequentially("Abcdefg123!");
  await expect(meter).toHaveAttribute("aria-valuetext", "Very strong");
  await expect(status).toHaveText("Password strength: Very strong");
  await expect(root.locator("#password-input")).toBeFocused();
});
