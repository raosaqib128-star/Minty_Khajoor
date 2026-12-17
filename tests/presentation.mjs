import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const browser = await chromium.launch({ channel: process.env.BROWSER || 'msedge' })
const local = process.env.SITE_URL || 'http://127.0.0.1:4173/'
const offline = new URL('../Khajoor Mintz.html', import.meta.url).href
const errors = []
const screenshots = 'tmp/checks/'
await mkdir(screenshots, { recursive: true })

async function review(url, width, height) {
  const page = await browser.newPage({
    viewport: { width, height }, reducedMotion: 'reduce', hasTouch: width < 768, isMobile: width < 768,
  })
  page.setDefaultTimeout(5000)
  const name = (url === offline ? 'offline' : 'local') + width
  const shot = id => page.screenshot({ path: screenshots+name+'-'+id+'.png' })
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => { if (['warning','error'].includes(m.type())) errors.push(m.text().slice(0,240)) })
  page.on('response', r => { if (!r.ok()) errors.push(r.status()+' '+r.url().slice(0,120)) })
  page.on('requestfailed', r => errors.push(r.failure().errorText+' '+r.url().slice(0,120)))
  page.on('request', r => {
    if (r.method() !== 'GET' || (r.url().startsWith('http') && (url === offline || !r.url().startsWith(local)))) {
      errors.push('Unexpected request '+r.url().slice(0,120))
    }
  })
  if (url === offline) await page.context().setOffline(true)
  await page.goto(url)
  await page.locator('h1').waitFor()
  await page.evaluate(() => document.fonts.ready)
  assert.deepEqual(await page.locator('main section').evaluateAll(els => els.map(s => s.id)),
    ['home', 'about', 'product', 'process', 'market', 'business', 'impact', 'team', 'contact'])
  assert.equal(await page.locator('#about h3').innerText(), 'Why Khajoor Mintz?')
  assert.equal(await page.locator('#process li').count(), 5)
  assert.equal(await page.locator('#team article').count(), 3)
  assert.equal(await page.locator('#impact article').count(), 3)
  assert.equal(await page.locator('#market article').count(), 3)
  assert.equal(await page.locator('h1').innerText().then(x => x.replace(/\s+/g,' ')), 'Tradition Meets a Refreshing Twist.')
  await shot('home')

  async function follow(link) {
    const target = await link.getAttribute('href')
    await link.click()
    await page.waitForFunction(hash => location.hash === hash, target)
    const aligned = await page.locator(target).evaluate(el => {
      const gap = el.getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().bottom
      return Math.abs(gap)<2 || (gap >= 0 && window.innerHeight + scrollY >= document.documentElement.scrollHeight-1)
    })
    assert(aligned, 'Anchor hidden or misaligned '+target+' '+name)
  }
  const menu = page.locator('.menu-toggle')
  if (await menu.isVisible()) {
    await menu.click()
    await shot('menu')
    await page.keyboard.press('Escape')
    assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  }
  for (const link of await page.locator('header nav a').all()) {
    if (await menu.isVisible()) await menu.click()
    if (!await link.isVisible()) continue
    await follow(link)
    assert.equal(await menu.getAttribute('aria-expanded'), 'false')
  }
  for (const link of await page.locator('footer a').all()) await follow(link)
  for (const selector of ['.hero-actions a:last-child', '.story .text-link', '.masthead .brand', '.discover', '.masthead .brand', '.hero-actions a:first-child']) {
    const link = page.locator(selector)
    if (await link.isVisible()) await follow(link)
  }

  for (const [i, button] of (await page.locator('.product-card button').all()).entries()) {
    await button.click()
    const dialog = page.locator('dialog')
    await dialog.waitFor()
    assert.match(await dialog.innerText(), i === 0 ? /botanical flavourings/ : /PKR 100/)
    await shot('product'+i)
    if (i === 0) await page.keyboard.press('Escape')
    else await dialog.locator('button').click()
    await dialog.waitFor({ state: 'detached' })
  }

  const totals = ['8,100','PKR 225,000','PKR 71,100','PKR 39,125','PKR 44,300']
  const lastQuarter = ['3,300','90,750','28,050','18,831.25','44,300']
  assert.deepEqual(await page.locator('.projection button strong').allTextContents(), totals)
  for (const [i, button] of (await page.locator('.projection button').all()).entries()) {
    await button.click()
    assert.equal(await button.getAttribute('aria-pressed'), 'true')
    assert.equal(await page.locator('.bar strong').last().innerText(), lastQuarter[i])
    assert(await page.locator('.bar').last().evaluate(el => el.clientHeight > 100))
    if (i === 3) {
      await page.locator('.projection').evaluate(el => el.scrollIntoView({ block:'center' }))
      await shot('chart')
    }
  }
  const send = page.getByRole('button', {name:'Send Message'})
  const valid = () => page.locator('form').evaluate(el => el.checkValidity())
  await send.click()
  assert(!await valid())
  await page.getByLabel('Name', {exact:true}).fill('Guest')
  await page.getByLabel('Email', {exact:true}).fill('invalid')
  await page.getByLabel('Message', {exact:true}).fill('Test message')
  assert(!await valid())
  await page.getByLabel('Email', {exact:true}).fill('guest@example.test')
  assert(await valid())
  await send.click()
  assert.match(await page.getByRole('status').innerText(), /Nothing was sent/)
  await page.evaluate(() => window.scrollTo(0,document.body.scrollHeight))
  await shot('footer')
  await page.evaluate(() => Promise.all([...document.images].map(img => { img.loading = 'eager'; return img.decode() })))
  assert.equal(await page.evaluate(() => [...document.fonts].filter(f => f.status==='loaded').length), 3)
  for (const checkWidth of [320,360,390,400,430,540,760,767,768,820,920,1024,1061,1180,1280,1366,1440,1920]) {
    await page.setViewportSize({width: checkWidth, height})
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    assert(overflow <= 1, 'Overflow by '+overflow+' at '+checkWidth+' '+name)
  }
  await page.close()
  console.log(name+' passed')
}
try {
  await review(local, 1366, 768)
  await review(local, 390, 844)
  await review(offline, 1366, 768)
  await review(offline, 360, 800)
  assert.deepEqual(errors, [])
  console.log('Presentation checks passed without page or console errors.')
} finally {
  if (errors.length) console.log(errors.slice(0, 5))
  await browser.close()
}
