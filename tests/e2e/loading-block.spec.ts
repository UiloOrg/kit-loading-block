import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('loading-block：按钮切换加载块', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('button', { name: '切换加载块' }).click();
  const block = page.locator('.u-loading-block');
  await expect(block).toBeVisible();
  await expect(block).toHaveCSS('position', 'fixed');
  const box = await block.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();
  if (box && viewport) {
    expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThanOrEqual(2);
    expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThanOrEqual(2);
  }
  await captureStep(page, testInfo, '01-block');
  await page.getByRole('button', { name: '切换加载块' }).click();
  await expect(page.locator('.u-loading-block')).toBeHidden();
  expect(errors).toEqual([]);
});
