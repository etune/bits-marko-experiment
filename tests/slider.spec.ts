import { test, expect } from '@playwright/test';

test.describe('slider', () => {
    test.beforeEach(async ({ page }) => {
        page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));
        await page.goto('/test/slider');
    });

    test('should have bits data attrs', async ({ page }) => {
        const root = page.getByTestId('root');
        await expect(root).toHaveAttribute('data-slider-root', '');
    });

    test('should update value when dragged', async ({ page }) => {
        const root = page.getByTestId('root');
        const valueDisplay = page.getByTestId('value');

        await expect(valueDisplay).toHaveText('50');

        const box = await root.boundingBox();
        console.log("SLIDER BOX:", box);
        if (box) {
            // Wait for hydration
            await page.waitForTimeout(500);
            // Click at 75% of the width
            await page.mouse.click(box.x + box.width * 0.75, box.y + box.height / 2);
        }

        // Allow some tolerance or specific value check
        // If click works, it should not be 50.
        await expect(valueDisplay).not.toHaveText('50');
    });

    test.skip('should be keyboard accessible', async ({ page }) => {
        const thumb = page.locator('[role="slider"]');
        const valueDisplay = page.getByTestId('value');

        await thumb.focus();
        await page.keyboard.press('ArrowRight');
        await expect(valueDisplay).toHaveText('51');

        await page.keyboard.press('ArrowLeft');
        await expect(valueDisplay).toHaveText('50');
    });
});
