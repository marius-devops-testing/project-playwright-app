import { expect, type Page, type Locator } from "@playwright/test";

export class InventoryPage {
    private readonly page: Page;
    private readonly pageTitle: Locator;
    private readonly shoppingCartLink: Locator;
    private readonly inventoryItem: Locator;



    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
        this.inventoryItem = page.locator('[data-test="inventory-item-name"]');
    }

    async verifyInventoryPageDisplay(pageTitle: string) {
        await expect(this.pageTitle).toBeVisible();
        await expect(this.pageTitle).toHaveText(pageTitle);
        await expect(this.inventoryItem).toHaveCount(6);
        await expect(this.shoppingCartLink).toBeVisible();
    }

}