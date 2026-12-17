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

  await page.getByRole('button', { name: '切换内联加载块' }).click();
  const inline = page.locator('.u-loading-block.is-inline');
  await expect(inline).toBeVisible();
  await expect(inline).toHaveCSS('position', 'absolute');
  await expect(page.locator('.demo-inline')).toContainText('局部内容区域');
  await captureStep(page, testInfo, '02-inline');

  await page.getByRole('button', { name: '切换自定义加载' }).click();
  const custom = page.locator('.u-loading-block[aria-label="自定义加载"]');
  await expect(custom).toBeVisible();
  await expect(custom.locator('.demo-spinner')).toBeVisible();
  await expect(custom.locator('.has-custom-spinner')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('loading-block：延迟显示、最短展示与背景样式', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const coverage = page.locator('#coverage');
  const closedCount = coverage.locator('#loading-closed-count');
  await expect(closedCount).toHaveText('1');
  await coverage.locator('#loading-delayed-open').click();
  const delayedBlock = coverage.locator('.u-loading-block', { hasText: '延迟覆盖块' });
  await expect(delayedBlock).toBeVisible({ timeout: 2_000 });
  await captureStep(page, testInfo, '03-delayed-visible', { selector: '#coverage' });
  await coverage.locator('#loading-delayed-close').click();
  await expect(delayedBlock).toHaveCount(0, { timeout: 2_000 });
  await expect(closedCount).toHaveText('2');

  await coverage.locator('#loading-delayed-open').click();
  await expect(delayedBlock).toBeVisible({ timeout: 2_000 });
  const shownAt = Date.now();
  await expect
    .poll(() => Date.now() - shownAt, { timeout: 2_000, intervals: [50] })
    .toBeGreaterThan(450);
  await coverage.locator('#loading-delayed-close').click();
  await expect(delayedBlock).toHaveCount(0);
  await expect(closedCount).toHaveText('3');

  await coverage.locator('#loading-bg-toggle').click();
  const backgroundBlock = coverage.locator('.u-loading-block', { hasText: '背景覆盖块' });
  await expect(backgroundBlock).toBeVisible();
  await expect(backgroundBlock).toHaveCSS('background-color', 'rgba(10, 20, 30, 0.8)');
  await captureStep(page, testInfo, '04-background', { selector: '#coverage' });

  expect(errors).toEqual([]);
});
