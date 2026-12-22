import { build } from 'vite'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const { output } = await build({
  base: './',
  build: {
    write: false,
    assetsInlineLimit: Infinity,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
const js = output.find((a) => a.type === 'chunk').code
const css = output.find((a) => a.fileName.endsWith('.css')).source
const credits = readdirSync('public/licenses')
  .map((f) => readFileSync('public/licenses/' + f, 'utf8'))
  .join('\n')
  .replaceAll('--', '—')
const html = output
  .find((a) => a.fileName === 'index.html')
  .source.replaceAll(
    './mark.svg',
    'data:image/svg+xml;base64,' + readFileSync('public/mark.svg').toString('base64'),
  )
  .replaceAll("./Curriculo-", "https://joao-pedro-gurgel.vercel.app/Curriculo-")
  .replaceAll("./agenda/", "https://joao-pedro-gurgel.vercel.app/agenda/")
  .replaceAll("./maquina/", "https://joao-pedro-gurgel.vercel.app/maquina/")
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(
    '</body>',
    () => '<script type="module">' + js.replaceAll('</script', '<\\/script') + '</script></body>',
  )
  .replace('</html>', () => '<!--\n' + credits + '\n--></html>')
writeFileSync('Joao-Pedro-Gurgel.html', html)
