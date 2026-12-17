import assert from 'node:assert/strict'
import { appendFile, readFile, readdir, stat } from 'node:fs/promises'

const base = '/Minty_Khajoor/'
const html = await readFile('dist/index.html', 'utf8')
assert(!html.includes('/src/') && !html.includes('.tsx'), 'Development entry point found in dist')

async function verifyFile(url, relativeTo = base) {
  const path = new URL(url, 'https://example.org' + relativeTo)
  assert(path.origin === 'https://example.org' && path.pathname.startsWith(base), 'Outside Pages base: ' + url)
  const name = path.pathname.slice(base.length)
  const file = await stat('dist/' + name)
  assert(file.isFile() && file.size > 0, 'Missing or empty asset: ' + name)
  return name
}

const files = []
for (const [, url] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
  files.push(await verifyFile(url))
}
const entry = files.find(name => /^assets\/[\w.-]+\.js$/.test(name))
const styles = files.find(name => /^assets\/[\w.-]+\.css$/.test(name))
assert(entry && html.includes('src="' + base + entry + '"'), 'Expected a compiled JS module under ' + base)
assert(styles && html.includes('href="' + base + styles + '"'), 'Expected a compiled stylesheet under ' + base)
const css = await readFile('dist/' + styles, 'utf8')
for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
  if (!url.startsWith('data:')) await verifyFile(url, base + styles)
}
for (const name of ['palm.svg', ...await readdir('public/images').then(names => names.map(n => 'images/' + n))]) {
  await verifyFile(name)
}
if (process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, 'entry=' + entry + '\nstyles=' + styles + '\n')
}
console.log('Checked Pages HTML, JS, CSS, fonts, icon and images under ' + base)
