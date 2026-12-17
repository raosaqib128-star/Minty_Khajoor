// Produce a single-file copy for a classroom with no server or network.
import { readFile, readdir, writeFile } from 'node:fs/promises'

const assets = await readdir('dist/assets')
async function dataURL(file, type) {
  const bytes = await readFile('dist/' + file)
  return 'data:' + type + ';base64,' + bytes.toString('base64')
}
let html = await readFile('dist/index.html', 'utf8')
let js = await readFile('dist/assets/' + assets.find(a => a.endsWith('.js')), 'utf8')
let css = await readFile('dist/assets/' + assets.find(a => a.endsWith('.css')), 'utf8')
for (const font of assets.filter(a => a.endsWith('.woff2'))) {
  css = css.replaceAll('./'+font, await dataURL('assets/'+font, 'font/woff2'))
}
html = html.replace(/<link rel="preload"[^>]+>/g, '')
const files = ['palm.svg', ...(await readdir('dist/images')).map(name => 'images/'+name)]
for (const file of files) {
  const data = await dataURL(file, file.endsWith('svg') ? 'image/svg+xml' : 'image/webp')
  html = html.replaceAll('./'+file, data)
  js = js.replaceAll('./'+file, data)
}
const licenses = []
for (const name of ['@fontsource-variable/dm-sans', '@fontsource-variable/cormorant-garamond', 'lucide-react', 'react', 'react-dom', 'scheduler']) {
  licenses.push(name+'\n'+await readFile('node_modules/'+name+'/LICENSE', 'utf8'))
}
const notices = licenses.join('\n\n')
await writeFile('dist/NOTICE.txt', notices)
html = html.replace(/<link rel="stylesheet"[^>]+>/, () => '<style>'+css+'</style>')
  .replace(/<script type="module"[^>]*><\/script>/, () => '<script type="module">'+js.replaceAll('</script', '<\\/script')+'</script>')
  .replace('</body>', () => '<script type="text/plain" id="licenses">'+notices+'</script></body>')
if (html.includes('./assets/') || html.includes('./images/') || html.includes('.woff2')) {
  throw new Error('Offline build still references a local asset.')
}
await writeFile('Khajoor Mintz.html', html)
console.log('Created offline presentation file Khajoor Mintz.html')
