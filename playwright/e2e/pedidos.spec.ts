import { test, expect } from '@playwright/test'

import { generateOrderNumber } from '../suport/helpers'


test.describe('Consutla pedido', () =>{

    test.beforeEach(async ({page}) => {
        await page.goto('http://localhost:5173')
        await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint')
        await page.getByRole('link', { name: 'Consultar Pedido' }).click()
        await expect(page.getByRole('heading')).toContainText('Consultar Pedido')
      })

test('Consutltar pedido aprovado', async ({ page }) => {
//teste
const orderNumber = 'VLO-21BDKT'

//Act
await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(orderNumber)
await page.getByRole('button', { name: 'Buscar Pedido' }).click()

//Assert
const containerPedido = page.getByRole('paragraph')
.filter({ hasText: /^Pedido$/ })
.locator('..')

await expect(containerPedido).toContainText(orderNumber, {timeout: 10_000})
await expect(page.getByText('APROVADO')).toBeVisible()
})

test('Deve exibir mensagem pedido nao encontrado', async ({ page }) => {
    //teste
    const orderNumber = generateOrderNumber()
    
    //Arrange
    await page.goto('http://localhost:5173')
    await expect(page.getByTestId('hero-section').getByRole('heading')).toContainText('Velô Sprint')
    await page.getByRole('link', { name: 'Consultar Pedido' }).click()
    await expect(page.getByRole('heading')).toContainText('Consultar Pedido')
    
    //Act
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(orderNumber)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()
    
    await expect(page.locator('#root')).toMatchAriaSnapshot(`
        - img
        - heading "Pedido não encontrado" [level=3]
        - paragraph: Verifique o número do pedido e tente novamente
        `)
    })
})




