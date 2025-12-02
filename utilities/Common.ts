import { expect, type Page, type Locator } from "@playwright/test";

export class Common {
    readonly page: Page;
    private readonly burgerMenu: Locator;
    private readonly logoutSidebarLink: Locator;
    

    constructor(page: Page) {
        this.page = page
        this.burgerMenu = page.getByRole('button', { name: 'Open Menu' });
        this.logoutSidebarLink = page.locator('[data-test="logout-sidebar-link"]');
    }

    async newPage(uri: string) {
        await this.page.goto(uri);
    }

    async logoutToApp() {
        await expect(this.burgerMenu).toBeVisible();
        await this.burgerMenu.click();
        await expect(this.logoutSidebarLink).toBeVisible();
        await this.logoutSidebarLink.click();
    }

    async listsShouldNotBeEqual(list1: string[], list2: string[]) {
        expect(list2).not.toEqual(list1);
    }
}