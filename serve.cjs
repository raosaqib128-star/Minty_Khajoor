// Static local presentation server. No packages, network access or form endpoints required.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const { spawn } = require('node:child_process')

const host = '127.0.0.1'
const port = 4173
const url = 'http://' + host + ':' + port + '/'
const folder = path.join(__dirname, 'dist')
const types = {
  '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.webp': 'image/webp', '.txt': 'text/plain'
}
const files = new Map()
function register(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const name = path.join(dir, entry.name)
    if (entry.isDirectory()) register(name)
    if (entry.isFile() && types[path.extname(name)]) {
      files.set('/'+path.relative(folder, name).split(path.sep).join('/'), name)
    }
  }
}
const server = http.createServer((req, res) => {
  const pathname = req.url.split('?')[0]
  // A new production build changes the JS and CSS filenames.
  if (!files.size || pathname === '/' || pathname === '/index.html') {
    files.clear()
    if (fs.existsSync(folder)) register(folder)
    files.set('/', files.get('/index.html'))
  }
  const filename = files.get(pathname)
  if (!filename || !['GET','HEAD'].includes(req.method)) {
    res.writeHead(404).end()
    return
  }
  fs.readFile(filename, (err, data) => {
    if (err) return res.writeHead(404).end()
    res.writeHead(200, {
      'Content-Type': types[path.extname(filename)], 'X-Khajoor-Mintz': 'presentation',
      'Cache-Control': 'no-cache', 'Content-Length': data.length
    })
    res.end(data)
  })
})

function openSite() {
  console.log('Khajoor Mintz is ready at ' + url)
  if (process.argv.includes('--open') && process.platform === 'win32') {
    const browser = spawn('explorer.exe', [url], { detached: true, stdio: 'ignore', windowsHide: true })
    browser.on('error', () => console.log('Open the URL above in your browser.'))
    browser.unref()
  }
}
server.on('error', err => {
  if (err.code !== 'EADDRINUSE') throw err
  function busy() {
    console.error('Port 4173 is busy. Open Khajoor Mintz.html instead.')
    process.exitCode = 1
  }
  http.get(url, res => {
    res.resume()
    if (res.headers['x-khajoor-mintz'] === 'presentation') openSite()
    else busy()
  }).on('error', busy).setTimeout(2000, function () { this.destroy() })
})
server.listen(port, host, () => {
  openSite()
  console.log('Keep this window open while presenting. Press Ctrl+C to stop.')
})
