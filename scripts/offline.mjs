import { build } from 'vite'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const uri = (path, type) => 'data:' + type + ';base64,' + readFileSync(path).toString('base64')
const images = [0, 1, 2, 3].map((i) => uri('public/art/' + i + '.webp', 'image/webp'))
const { output } = await build({
  plugins: [
    {
      name: 'inline-sculptures',
      transform(code, id) {
        if (id.endsWith('/src/demos.js')) return code.replace('./art/2.webp', images[2])
        if (id.endsWith('/src/scene.js')) {
          return code.replace(
            "'url(./art/' + visible + '.webp)'",
            "'url(' + " + JSON.stringify(images) + "[visible] + ')'",
          )
        }
      },
    },
  ],
  build: {
    write: false,
    assetsInlineLimit: Infinity,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
const js = output.find((entry) => entry.type === 'chunk').code
const css = output.find((entry) => entry.fileName.endsWith('.css')).source
const credits = readdirSync('public/licenses')
  .map((f) => readFileSync('public/licenses/' + f, 'utf8'))
  .join('\n')
  .replaceAll('--', '—')
const page = readFileSync('index.html', 'utf8')
  .replace(/<link rel="preload"[^>]*>/, '')
  .replaceAll('./jg.svg', uri('public/jg.svg', 'image/svg+xml'))
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(
    /<script type="module".*?<\/script>/,
    () => '<script type="module">' + js.replaceAll('</script', '<\\/script') + '</script>',
  )
  .replace('</html>', () => '<!--\n' + credits + '\n-->\n</html>')
writeFileSync('Joao-Pedro-Gurgel.html', page)
