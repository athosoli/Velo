import { test, expect } from '@playwright/test'

test('Consutltar pedido aprovado', async ({ page }) => {
//Arrange
await page.goto('http://localhost:5173')
await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint')

await page.getByRole('link', { name: 'Consultar Pedido' }).click()
await expect(page.getByRole('heading')).toContainText('Consultar Pedido')

//Act
await page.getByRole('textbox', { name: 'Número do Pedido' }).fill('VLO-21BDKT')
await page.getByRole('button', { name: 'Buscar Pedido' }).click()

//Assert
await expect(page.getByText('VLO-21BDKT')).toBeVisible({timeout: 30_000})
await expect(page.getByText('VLO-21BDKT')).toContainText('VLO-21BDKT')

await expect(page.getByText('APROVADO')).toBeVisible()
await expect(page.getByText('APROVADO')).toContainText('APROVADO')
});






