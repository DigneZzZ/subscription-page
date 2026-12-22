import { expect, test } from '@playwright/test'

const LAYOUTS = [
    'aurora',
    'banner',
    'billboard',
    'classic',
    'columns',
    'frost',
    'hero',
    'network',
    'obsidian',
    'tiles'
]

const VIEWPORTS = [
    { name: 'desktop', width: 1440, height: 1000 },
    { name: 'phone', width: 390, height: 844 }
]

for (const layout of LAYOUTS) {
    for (const { name, ...viewport } of VIEWPORTS) {
        test(`${layout}: footer shows the offer link on ${name}`, async ({ page }, testInfo) => {
            const text = 'Публичная оферта и «условия»'
            await page.setViewportSize(viewport)
            await page.goto(`/?layout=${layout}&offer=${encodeURIComponent(text)}`)
            const link = page.getByRole('link', { name: text })
            await expect(link).toBeVisible()
            await expect(link).toHaveAttribute('href', 'https://legal.example/offer')
            await expect(link).toHaveAttribute('target', '_blank')
            // Scroll to the very end, as a subscriber would.
            await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
            // trial: fails if something (e.g. the Frost dock) covers the link
            await link.click({ trial: true })
            await page.screenshot({ path: testInfo.outputPath(`${layout}-${name}.png`) })
        })
    }
}

test('without a custom text the link uses the page language', async ({ page }) => {
    await page.goto('/?layout=frost&offer=')
    await expect(page.getByRole('link', { name: 'Публичная оферта', exact: true })).toBeVisible()
})

test('no offer link when it is not configured', async ({ page }) => {
    await page.goto('/?layout=frost')
    await expect(page.locator('html')).toBeVisible()
    await expect(page.getByRole('heading').first()).toBeVisible()
    await expect(page.getByRole('link', { name: /оферта|offer/i })).toHaveCount(0)
})
