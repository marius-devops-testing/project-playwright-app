import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { user, lockedUser, uri, pageTitle, errorMessage } from "../data/test-data.json";

test.describe('Auth test', () => {
    
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        await loginPage.gotoLoginPage(uri.loginUri);
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });
    
    test('User log in succefull', async ({ page }) => {
        await loginPage.login(user.username, user.password);
        await loginPage.verifyUserLogin(uri.inventoryUri);
        await inventoryPage.verifyInventoryPageDisplay(pageTitle.inventory);
    })

    test('Locked user cannot log in', async ({ page }) => {
        await loginPage.login(lockedUser.username, lockedUser.password);
        await loginPage.VerifyUserLoginErrorMessage(uri.loginUri, errorMessage.locked);
    });

});