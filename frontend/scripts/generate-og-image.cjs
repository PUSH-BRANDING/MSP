const fs = require('fs'), sharp = require('sharp'), path = require('path')
const pub = path.join(__dirname, '../public'), src = path.join(__dirname, '../src/assets')
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)
;(async () => {
  await sharp(svg(1200, 630, `<rect width="1200" height="630" fill="#000000"/><circle cx="980" cy="120" r="260" fill="#C9A464" opacity=".1"/>
  <rect x="80" y="210" width="72" height="3" fill="#C9A464"/>
  <text x="80" y="300" font-family="Arial" font-size="72" font-weight="300" fill="#FFFFFF">International lighting</text>
  <text x="80" y="390" font-family="Arial" font-size="72" font-weight="300" fill="#FFFFFF">expertise, delivered on site.</text>
  <text x="80" y="520" font-family="Arial" font-size="28" fill="#BDBDBD">Modern Specialties for Projects · Riyadh · Jeddah · Dammam</text>`)).jpeg({ quality: 88 }).toFile(path.join(pub, 'og-image.jpg'))
  const logo = svg(480, 140, `<rect width="480" height="140" fill="none"/><text x="0" y="100" font-family="Arial" font-size="104" font-weight="700" fill="#000000" letter-spacing="6">MSP</text>`)
  await sharp(logo).png().toFile(path.join(pub, 'logo.png'))
  await sharp(logo).webp().toFile(path.join(src, 'logo.webp'))
  const markSvg = fs.readFileSync(path.join(src, 'MSP-Brandmark-black.svg'), 'utf8')
  const faviconPaths = markSvg.match(/<path[\s\S]*?\/>/g).join('\n  ').replace(/class="cls-1"/g, 'class="mark"')
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="136 59 107 107">\n  <style>.mark{fill:#000000}@media(prefers-color-scheme:dark){.mark{fill:#FFFFFF}}</style>\n  ${faviconPaths}\n</svg>\n`
  fs.writeFileSync(path.join(pub, 'favicon.svg'), faviconSvg)
  const faviconPngSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="136 59 107 107">\n  ${faviconPaths.replace(/class="mark"/g, 'fill="#000000"')}\n</svg>\n`
  await sharp(Buffer.from(faviconPngSvg)).resize(256, 256).png().toFile(path.join(pub, 'favicon.png'))
  console.log('OG image, logo and favicon generated')
})()
