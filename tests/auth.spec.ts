import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { user, lockedUser, uri, pageTitle, errorMessage } from "../data/test-data.json";
import { Common } from "../utilities/Common";

test.describe('Authentification et Gestion de Compte', {
    tag: '@Auth'
}, () => {
    
    let loginPage: LoginPage;
    let inventoryPage: InventoryPage;
    let commonPage: Common;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        commonPage = new Common(page);
        await commonPage.newPage(uri.loginUri);
    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });
    
    test('Connexion réussie avec un utilisateur standard', {
        tag: ['@Critique', '@TC-AUTH-001'],
        annotation: {
            type: 'Fonctionnel - Happy Path',
            description: "Vérifier qu'un utilisateur valide peut se connecter avec succès"
        }
    }, async ({ page }) => {
        await loginPage.login(user.username, user.password);
        await loginPage.verifyUserLogin(uri.inventoryUri);
        await inventoryPage.verifyInventoryPageDisplay(pageTitle.inventory);
    })

    test('Tentative de connexion avec un utilisateur bloqué', {
        tag: ['@Haute', '@TC-AUTH-002'],
        annotation: {
            type: "Fonctionnel - Cas d'erreur" ,
            description: "Vérifier que l'application empêche la connexion d'un utilisateur verrouillé"
        }
    }, async ({ page }) => {
        await loginPage.login(lockedUser.username, lockedUser.password);
        await loginPage.VerifyUserLoginErrorMessage(uri.loginUri, errorMessage.locked);
    });

    test("Déconnexion de l'application", {
        tag: ['@TC-AUTH-003', '@Haute'],
        annotation: {
            type: "Fonctionnel",
            description: "Vérifier que l'utilisateur peut se déconnecter correctement"
        }
    }, async ({ page }) => {
        await loginPage.login(user.username, user.password);
        await commonPage.LogoutToApp();
        await commonPage.newPage(uri.inventoryUri);
        await loginPage.VerifyUserLoginErrorMessage(uri.loginUri, errorMessage.protectedPage);
    });

});