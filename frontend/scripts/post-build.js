import fs from 'fs'
import path from 'path'
import archiver from 'archiver'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const htmlPath = path.join(dist, 'index.html')

if (fs.existsSync(htmlPath)) {
  let html = fs.readFileSync(htmlPath, 'utf8')
  html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]*assets\/[^"]+\.css)"[^>]*>/g, (orig, href) => {
    const cleanHref = href.replace(/^.*(?=assets\/)/, '')
    const file = path.join(dist, cleanHref)
    if (fs.existsSync(file)) {
      const css = fs.readFileSync(file, 'utf8')
      fs.unlinkSync(file)
      console.log('Inlined critical CSS:', cleanHref)
      return `<style>${css}</style>`
    }
    return orig
  })
  fs.writeFileSync(htmlPath, html)
}

// Keep 404.html SPA redirect for GitHub Pages, remove it on Cloudflare Pages so CF serves index.html cleanly
const pub404 = path.join(root, 'public', '404.html')
const dist404 = path.join(dist, '404.html')
if (process.env.CF_PAGES) {
  if (fs.existsSync(dist404)) fs.unlinkSync(dist404)
} else if (fs.existsSync(pub404) && !fs.existsSync(dist404)) {
  fs.copyFileSync(pub404, dist404)
} else if (!fs.existsSync(dist404) && fs.existsSync(htmlPath)) {
  fs.copyFileSync(htmlPath, dist404)
}

const out = path.join(root, 'dist.zip')
if (fs.existsSync(out)) fs.unlinkSync(out)
const output = fs.createWriteStream(out)
const zip = archiver('zip', { zlib: { level: 9 } })
output.on('close', () => console.log(`dist.zip created (${(zip.pointer() / 1024).toFixed(0)} KB)`))
zip.on('error', e => { throw e })
zip.pipe(output)
zip.directory(dist, false)
await zip.finalize()
