import { test, expect } from '@playwright/test';

test.describe('shadcn-ui', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/shadcn');
    });

    test('should render card with correct classes', async ({ page }) => {
        const card = page.locator('.rounded-lg.border.bg-card');
        await expect(card).toBeVisible();
        await expect(card).toHaveClass(/shadow-sm/);
    });

    test('should render buttons with variants', async ({ page }) => {
        const defaultBtn = page.getByRole('button', { name: 'Default' });
        await expect(defaultBtn).toBeVisible();
        await expect(defaultBtn).toHaveClass(/bg-primary/);

        const destructiveBtn = page.getByRole('button', { name: 'Destructive' });
        await expect(destructiveBtn).toBeVisible();
        await expect(destructiveBtn).toHaveClass(/bg-destructive/);

        const outlineBtn = page.getByRole('button', { name: 'Outline' });
        await expect(outlineBtn).toBeVisible();
        await expect(outlineBtn).toHaveClass(/border-input/);
    });

    test('should render badges with variants', async ({ page }) => {
        const defaultBadge = page.locator('div', { hasText: 'Default' }).nth(1); // nth(1) because button 'Default' also exists
        // Actually, let's use specific selector or filter since "Default" text is shared.
        // Or better, just locate by class base.
        const badge = page.locator('.rounded-full.border.px-2\\.5').first();
        await expect(badge).toBeVisible();

        await expect(page.getByText('Secondary')).toBeVisible();
        await expect(page.getByText('Secondary')).toHaveClass(/bg-secondary/);
        await expect(page.getByText('Destructive')).toHaveClass(/bg-destructive/);
    });

    test('should render separator', async ({ page }) => {
        const separator = page.locator('.shrink-0.bg-border');
        await expect(separator).toBeVisible();
        await expect(separator).toHaveClass(/h-\[1px\]/);
        await expect(separator).toHaveClass(/bg-border/);
    });

    test('should render inputs and labels', async ({ page }) => {
        const input = page.locator('input[type="email"]');
        const label = page.locator('label', { hasText: 'Email' });

        await expect(label).toBeVisible();
        await expect(label).toHaveClass(/text-sm/);

        await expect(input).toBeVisible();
        await expect(input).toHaveClass(/rounded-md/);
        await expect(input).toHaveClass(/border-input/);
        await expect(input).toHaveClass(/rounded-md/);
        await expect(input).toHaveClass(/border-input/);
    });

    test('should render checkbox and switch', async ({ page }) => {
        const checkbox = page.locator('button[role="checkbox"]');
        await expect(checkbox).toBeVisible();
        await expect(checkbox).toHaveClass(/rounded-sm/);
        await expect(checkbox).toHaveClass(/border-primary/);

        // Test toggling checkbox
        await checkbox.click();
        await expect(checkbox).toHaveAttribute('aria-checked', 'true');
        await expect(checkbox).toHaveAttribute('data-state', 'checked');

        const switchEl = page.locator('button[role="switch"]');
        await expect(switchEl).toBeVisible();
        await expect(switchEl).toHaveClass(/rounded-full/);

        // Test toggling switch
        await switchEl.click();
        // Switch primitive seems to use aria-checked and data-state too
        await expect(switchEl).toHaveAttribute('aria-checked', 'true');
        await expect(switchEl).toHaveAttribute('data-state', 'checked');
        await expect(switchEl).toHaveAttribute('aria-checked', 'true');
        await expect(switchEl).toHaveAttribute('data-state', 'checked');
    });

    test('should render radio group', async ({ page }) => {
        const radioGroup = page.locator('div[role="radiogroup"]');
        await expect(radioGroup).toBeVisible();

        const radioItem = page.locator('button[role="radio"]').nth(1); // 'Comfortable' is default? default value='comfortable', so item 'comfortable' should be checked.
        // Item 'comfortable' is 2nd one. nth(1).

        // Wait for hydration/rendering
        await expect(radioItem).toBeVisible();
        await expect(radioItem).toHaveAttribute('aria-checked', 'true', { timeout: 10000 });

        // Test interaction
        const firstItem = page.locator('button[role="radio"]').first();
        await firstItem.click();
        await expect(firstItem).toHaveAttribute('aria-checked', 'true');
        await expect(radioItem).toHaveAttribute('aria-checked', 'false');
    });
});
