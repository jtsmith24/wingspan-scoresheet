import type { Page } from "@playwright/test";
import { expect, openApp, playQuickGame, test } from "./helpers";

const footer = (page: Page) => page.locator("footer.site-footer");
const link = (page: Page) => footer(page).getByRole("link", { name: "Send feedback" });

/** How far the footer's top sits below the lowest bottom of everything else on the page. */
const gapAboveFooter = (page: Page) =>
  page.evaluate(() => {
    const f = document.querySelector("footer.site-footer")!;
    const top = f.getBoundingClientRect().top;
    const others = [...document.querySelectorAll("main *")].filter(
      el => !f.contains(el) && el.getClientRects().length > 0 && !el.closest(".past-games")
    );
    return top - Math.max(...others.map(el => el.getBoundingClientRect().bottom));
  });

test.describe("feedback line", () => {
  test("one quiet line at the foot of the page, linking to a mail draft", async ({ page }) => {
    await openApp(page);
    await expect(footer(page)).toHaveText("Unofficial, fan-made · Send feedback");
    await expect(link(page)).toHaveAttribute(
      "href",
      "mailto:jordansmithdev@gmail.com?subject=Wingspan%20score%20sheet"
    );
    // Nothing else: no GitHub link, no second line.
    await expect(footer(page).getByRole("link")).toHaveCount(1);
    await expect(page.locator("footer")).toHaveCount(1);

    expect(await gapAboveFooter(page)).toBeGreaterThan(16);
    const look = await footer(page).evaluate(f => {
      const r = f.getBoundingClientRect();
      const s = getComputedStyle(f);
      return {
        centerOffset: Math.abs(r.left + r.width / 2 - window.innerWidth / 2),
        lines: Math.round(r.height / parseFloat(s.lineHeight)),
        fontSize: parseFloat(s.fontSize),
        bodySize: parseFloat(getComputedStyle(document.body).fontSize),
        opacity: parseFloat(s.opacity),
        labelFont: s.fontFamily === getComputedStyle(document.querySelector(".sheet-actions")!).fontFamily,
      };
    });
    expect(look.centerOffset).toBeLessThan(1);
    expect(look.lines).toBe(1);
    expect(look.fontSize).toBeLessThan(look.bodySize);
    expect(look.opacity).toBeLessThan(1);
    expect(look.labelFont).toBe(true);
  });

  test("sits clear of the storage note", async ({ page }) => {
    await page.addInitScript(() => {
      Storage.prototype.setItem = () => {
        throw new DOMException("blocked", "SecurityError");
      };
    });
    await page.goto("/");
    await expect(page.locator(".storage-note")).toBeVisible();
    const note = await page.locator(".storage-note").boundingBox();
    const foot = await footer(page).boundingBox();
    expect(foot!.y - (note!.y + note!.height)).toBeGreaterThan(16);
    expect(await gapAboveFooter(page)).toBeGreaterThan(16);
  });

  test("stays under the Past games drawer", async ({ page }) => {
    const sheet = await openApp(page);
    await playQuickGame(sheet);
    await sheet.endButton().click();
    await sheet.pastButton().click();
    await expect(page.locator(".past-drawer")).toBeVisible();
    await footer(page).scrollIntoViewIfNeeded();
    const onTop = await link(page).evaluate(a => {
      const r = a.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!hit && a.contains(hit);
    });
    expect(onTop).toBe(false);
  });
});
