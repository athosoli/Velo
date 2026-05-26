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

const order = {
    number: 'VLO-21BDKT',
    status: 'APROVADO',
    color: 'Midnight Black',
    wheels: 'aero Wheels',
    custumer:{
        name:'athos oliveira',
        email:'athos@athos.com'
    },
    payment:'À Vista'
}


await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number)
await page.getByRole('button', { name: 'Buscar Pedido' }).click()

await expect(page.getByTestId(`order-result-${order.number}`)).toMatchAriaSnapshot(`
    - img
    - paragraph: Pedido
    - paragraph: ${order.number}
    - status:
        - img
        - text: ${order.status}
    - img "Velô Sprint"
    - paragraph: Modelo
    - paragraph: Velô Sprint
    - paragraph: Cor
    - paragraph: ${order.color}
    - paragraph: Interior
    - paragraph: cream
    - paragraph: Rodas
    - paragraph: ${order.wheels}
    - heading "Dados do Cliente" [level=4]
    - paragraph: Nome
    - paragraph: ${order.custumer.name}
    - paragraph: Email
    - paragraph: ${order.custumer.email}
    - paragraph: Loja de Retirada
    - paragraph
    - paragraph: Data do Pedido
    - paragraph: /\\d+\\/\\d+\\/\\d+/
    - heading "Pagamento" [level=4]
    - paragraph: ${order.payment}
    - paragraph: /R\\$ \\d+\\.\\d+,\\d+/
    `)

const statusBadge = page.getByRole('status').filter({hasText: order.status})

await expect(statusBadge).toHaveClass(/bg-green-100/)
await expect(statusBadge).toHaveClass(/text-green-700/)

const statusIcon = statusBadge.locator('svg')
await expect(statusIcon).toHaveClass(/lucide-circle-check-big/)


})

test('Consutltar pedido reprovado', async ({ page }) => {

    const order = {
        number: 'VLO-5QOAX0',
        status: 'REPROVADO',
        color: 'Glacier Blue',
        wheels: 'sport Wheels',
        custumer:{
            name:'maria jose',
            email:'aa@aa.com'
        },
        payment:'À Vista'
    }
    
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()

    await expect(page.getByTestId(`order-result-${order.number}`)).toMatchAriaSnapshot(`
        - img
        - paragraph: Pedido
        - paragraph: ${order.number}
        - status:
            - img
            - text: ${order.status}
        - img "Velô Sprint"
        - paragraph: Modelo
        - paragraph: Velô Sprint
        - paragraph: Cor
        - paragraph: ${order.color}
        - paragraph: Interior
        - paragraph: cream
        - paragraph: Rodas
        - paragraph: ${order.wheels}
        - heading "Dados do Cliente" [level=4]
        - paragraph: Nome
        - paragraph: ${order.custumer.name}
        - paragraph: Email
        - paragraph: ${order.custumer.email}
        - paragraph: Loja de Retirada
        - paragraph
        - paragraph: Data do Pedido
        - paragraph: /\\d+\\/\\d+\\/\\d+/
        - heading "Pagamento" [level=4]
        - paragraph: ${order.payment}
        - paragraph: /R\\$ \\d+\\.\\d+,\\d+/
        `)

    const statusBadge = page.getByRole('status').filter({hasText: order.status})

    await expect(statusBadge).toHaveClass(/bg-red-100/)
    await expect(statusBadge).toHaveClass(/text-red-700/)
    
    const statusIcon = statusBadge.locator('svg')
    await expect(statusIcon).toHaveClass(/lucide-circle-x/)
})

test('Consutltar pedido em analise', async ({ page }) => {

    const order = {
        number: 'VLO-3NW2IL',
        status: 'EM_ANALISE',
        color: 'Lunar White',
        wheels: 'aero Wheels',
        custumer:{
            name: 'mister big',
            email:'mist@big.com'
        },
        payment:'À Vista'
    }
    
    await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(order.number)
    await page.getByRole('button', { name: 'Buscar Pedido' }).click()
    
    await expect(page.getByTestId(`order-result-${order.number}`)).toMatchAriaSnapshot(`
        - img
        - paragraph: Pedido
        - paragraph: ${order.number}
        - status:
            - img
            - text: ${order.status}
        - img "Velô Sprint"
        - paragraph: Modelo
        - paragraph: Velô Sprint
        - paragraph: Cor
        - paragraph: ${order.color}
        - paragraph: Interior
        - paragraph: cream
        - paragraph: Rodas
        - paragraph: ${order.wheels}
        - heading "Dados do Cliente" [level=4]
        - paragraph: Nome
        - paragraph: ${order.custumer.name}
        - paragraph: Email
        - paragraph: ${order.custumer.email}
        - paragraph: Loja de Retirada
        - paragraph
        - paragraph: Data do Pedido
        - paragraph: /\\d+\\/\\d+\\/\\d+/
        - heading "Pagamento" [level=4]
        - paragraph: ${order.payment}
        - paragraph: /R\\$ \\d+\\.\\d+,\\d+/
        `)

    const statusBadge = page.getByRole('status').filter({hasText: order.status})

    await expect(statusBadge).toHaveClass(/bg-amber-100/)
    await expect(statusBadge).toHaveClass(/text-amber-700/)
    
    const statusIcon = statusBadge.locator('svg')
    await expect(statusIcon).toHaveClass(/lucide-clock-icon/)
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




