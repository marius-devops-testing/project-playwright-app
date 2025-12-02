import { expect, test } from "@playwright/test";
import { Common } from "../utilities/Common";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { uri, user, filterOption } from "../data/test-data.json";

test.describe("Catalogue et Navigation (Inventory)", {
    tag: ['@Catalogue', '@Inventory']
}, () => {

    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let commonPage: Common;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        commonPage = new Common(page);
        await commonPage.newPage(uri.loginUri);
        await loginPage.login(user.username, user.password);
    });

    test('Tri des produits par prix croissant', {
        tag: ['@TC-CAT-001', '@Moyenne'],
        annotation: {
            type: 'Fonctionnel',
            description: "Vérifier le bon fonctionnement du filtre de tri par prix"
        }
    }, async ({ page }) => {
        const oldProductList = await inventoryPage.getProductNameList();
        console.log(oldProductList);
        await inventoryPage.selectFilterOption(filterOption.lohi);
        const newProductList = await inventoryPage.getProductNameList();
        console.log(newProductList);
        await commonPage.listsShouldNotBeEqual(oldProductList, newProductList);
        await inventoryPage.PriceShouldBeSortLowToHigh()
    });

    test("Consultation de la fiche détail d'un produit", {
        tag: ['@TC-CAT-002', '@Moyenne'],
        annotation: {
            type: 'Fonctionnel',
            description: "Vérifier l'accès et l'affichage des informations détaillées d'un produit"
        }
    }, async ({ page }) => {

    });

});
