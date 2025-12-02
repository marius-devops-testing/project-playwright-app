import { expect, type Page, type Locator } from "@playwright/test";

export class InventoryPage {
    private readonly page: Page;
    private readonly pageTitle: Locator;
    private readonly shoppingCartLink: Locator;
    private readonly inventoryItem: Locator;
    private readonly productSortSelect: Locator;
    private readonly productPrice: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
        this.inventoryItem = page.locator('[data-test="inventory-item-name"]');
        this.productSortSelect = page.locator('[data-test="product-sort-container"]');
        this.productPrice = page.locator('[data-test="inventory-item-price"]');
    }

    async verifyInventoryPageDisplay(pageTitle: string) {
        await expect(this.pageTitle).toBeVisible();
        await expect(this.pageTitle).toHaveText(pageTitle);
        await expect(this.inventoryItem).toHaveCount(6);
        await expect(this.shoppingCartLink).toBeVisible();
    }

    async selectFilterOption(filterOption: string) {
        await expect(this.productSortSelect).toBeVisible();
        await this.productSortSelect.selectOption({ label: filterOption });
    }

    async getProductNameList(): Promise<string[]> {
        await expect(this.inventoryItem.first()).toBeVisible(); 
        const productNameList = await this.inventoryItem.allInnerTexts();
        return productNameList;
    }

    async PriceShouldBeSortLowToHigh() {
        const productList = await this.productPrice.allInnerTexts();
        console.log(productList);
        const prices = productList.map(price => parseFloat(price.replace('$', '')));
        const expectedSortedPrices = [...prices].sort((a, b) => a - b);
        console.log(expectedSortedPrices);
        expect(prices).toEqual(expectedSortedPrices);
    }

}