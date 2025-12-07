import { test, expect } from '@playwright/test';

test.describe('toggle', () => {
    test.beforeEach(async ({ page }) => {
        page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));
        await page.goto('/test/toggle');
    });

    test('should have bits data attrs', async ({ page }) => {
        const root = page.getByTestId('root');
        await expect(root).toHaveAttribute('data-toggle-root', '');
    });

    test('should toggle when clicked', async ({ page }) => {
        const root = page.getByTestId('root');

        await expect(root).toHaveAttribute('data-state', 'off');
        await expect(root).toHaveAttribute('aria-pressed', 'false');

        await root.click();

        await expect(root).toHaveAttribute('data-state', 'on');
        await expect(root).toHaveAttribute('aria-pressed', 'true');
    });

    test('should toggle when ENTER key is pressed', async ({ page }) => {
        const root = page.getByTestId('root');

        await root.focus();
        await page.keyboard.press('Enter');

        await expect(root).toHaveAttribute('data-state', 'on');
    });

    test('should toggle when SPACE key is pressed', async ({ page }) => {
        const root = page.getByTestId('root');

        await root.focus();
        await page.keyboard.press('Space');

        await expect(root).toHaveAttribute('data-state', 'on');
    });

    test('should be disabled when disabled param is true', async ({ page }) => {
        // We added a hardcoded disabled toggle to test page
        const root = page.getByTestId('disabled-root');

        await expect(root).toHaveAttribute('data-disabled', '');
        await expect(root).toBeDisabled();
    });

    test('should respect binding to the pressed prop', async ({ page }) => {
        const binding = page.getByTestId('binding');
        const root = page.getByTestId('root');

        await expect(binding).toHaveText('false');
        await binding.click();

        await expect(binding).toHaveText('true');
        await expect(root).toHaveAttribute('data-state', 'on');
    });
});
