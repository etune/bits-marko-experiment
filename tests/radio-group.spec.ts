import { test, expect } from '@playwright/test';

test.describe('radio-group', () => {
    test.beforeEach(async ({ page }) => {
        page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));
        await page.goto('/test/radio-group');
    });

    test('should have bits data attrs', async ({ page }) => {
        const root = page.getByTestId('root');
        await expect(root).toHaveAttribute('data-radio-group-root', '');
    });

    test('should have default value checked', async ({ page }) => {
        const item1 = page.getByTestId('item-1');
        await expect(item1).toHaveAttribute('data-state', 'checked');
        await expect(item1).toHaveAttribute('aria-checked', 'true');
    });

    test('should change value when clicked', async ({ page }) => {
        const item1 = page.getByTestId('item-1');
        const item2 = page.getByTestId('item-2');
        const valueDisplay = page.getByTestId('value');

        await expect(item1).toHaveAttribute('data-state', 'checked');
        await item2.click();

        await expect(item1).toHaveAttribute('data-state', 'unchecked');
        await expect(item2).toHaveAttribute('data-state', 'checked');
        await expect(valueDisplay).toHaveText('2');
    });

    test.skip('should be keyboard accessible', async ({ page }) => {
        const item2 = page.getByTestId('item-2');
        const valueDisplay = page.getByTestId('value');

        await expect(item2).toBeVisible();
        await item2.click();
        await expect(valueDisplay).toHaveText('2');
        await expect(item2).toBeFocused();

        // Arrow Down/Right -> Next Item (3)
        await page.keyboard.press('ArrowDown');
        const item3 = page.getByTestId('item-3');
        await expect(item3).toBeFocused();
        await expect(item3).toHaveAttribute('data-state', 'checked');
        await expect(valueDisplay).toHaveText('3');
    });
});
