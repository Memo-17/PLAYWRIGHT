//New test para tienda online
import { test, expect } from '@playwright/test';

//Pseudo código
//1. Acceder a la url de la tienda online
test('Agregar producto al carrito desde la tienda online', async ({ page }) => {
    await page.goto('https://automationexercise.com/');

//2. Hacer un hover sobre el primer producto
    //No Aplica
    
//3. Hacer click en el primer producto ver mas detalles
    await page.locator('(//a[@href="/product_details/1"])[1]').click();

//4. Hacer click en el botón + para aumentar la cantidad a 2
    await page.locator("//input[@id='quantity']").click();
    await page.locator("//input[@id='quantity']").fill('2');

//5. Hacer click en el botón añadir al carrito
    await page.locator("//button[normalize-space()='Add to cart']").click();
    
//6. Verificar (expect) que en modal de confirmación diga "Your product has been added to cart."
    await expect(page.locator("//div[@class='modal-content']")).toContainText('Your product has been added to cart.');
    
//7. Click en botón "Continue shopping"
    await expect(page.locator("//div[@class='modal-content']")).toBeVisible();
    await expect(page.locator("//button[@data-dismiss='modal']")).toBeVisible();
    await page.locator("//button[@data-dismiss='modal']").click();
    
//8. Modal no debe estar visible
    await expect(page.locator("//div[@class='modal-content']")).not.toBeVisible();
    await page.waitForTimeout(10000);
})