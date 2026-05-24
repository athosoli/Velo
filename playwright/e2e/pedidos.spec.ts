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

const orderNumber = 'VLO-21BDKT'

await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(orderNumber)
await page.getByRole('button', { name: 'Buscar Pedido' }).click()

const containerPedido = page.getByRole('paragraph')
.filter({ hasText: /^Pedido$/ })
.locator('..')

await expect(containerPedido).toContainText(orderNumber, {timeout: 10_000})
await expect(page.getByText('APROVADO')).toBeVisible()
})

test('Deve exibir mensagem pedido nao encontrado', async ({ page }) => {

    const orderNumber = generateOrderNumber()
    
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(orderNumber)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()
    
    await expect(page.locator('#root')).toMatchAriaSnapshot(`
        - img
        - heading "Pedido não encontrado" [level=3]
        - paragraph: Verifique o número do pedido e tente novamente
        `)
    })
})




