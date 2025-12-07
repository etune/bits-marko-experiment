import { test, expect } from '@playwright/test';

test.describe('checkbox', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/test/checkbox');
    });

    test('should have bits data attrs', async ({ page }) => {
        const root = page.getByTestId('root');
        await expect(root).toHaveAttribute('data-checkbox-root', '');
    });

    test('should toggle when clicked', async ({ page }) => {
        const root = page.getByTestId('root');
        const output = page.getByTestId('output');

        await expect(root).toHaveAttribute('data-state', 'unchecked');
        await expect(root).toHaveAttribute('aria-checked', 'false');
        await expect(output).toHaveText('false');

        await root.click();

        await expect(root).toHaveAttribute('data-state', 'checked');
        await expect(root).toHaveAttribute('aria-checked', 'true');
        await expect(output).toHaveText('true');
    });

    test('should toggle when SPACE is pressed', async ({ page }) => {
        const root = page.getByTestId('root');
        await root.focus();
        await page.keyboard.press('Space');
        await expect(root).toHaveAttribute('data-state', 'checked');
    });
});
