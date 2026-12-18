import { readFileSync } from 'node:fs'
import { defineConfig } from 'tsdown'

// Keep the font and its license in the one downloadable stylesheet.
const baloo = 'node_modules/@fontsource/baloo-2'
const license = readFileSync(`${baloo}/LICENSE`, 'utf8').trimEnd()
const font = readFileSync(`${baloo}/files/baloo-2-latin-700-normal.woff2`)

export default defineConfig({
  entry: ['src/neo-amber.css'],
  platform: 'browser',
  css: { fileName: 'neo-amber.css' },
  plugins: [{
    name: 'embed-baloo',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const css = bundle['neo-amber.css']
        if (css?.type !== 'asset') throw new Error('Missing theme stylesheet')
        this.emitFile({ type: 'asset', fileName: 'neo-amber/700.woff2', source: font })
        this.emitFile({ type: 'asset', fileName: 'neo-amber/OFL.txt', source: license })
        css.source = `/*!
${license}
*/
@font-face {
  font-family: "Baloo 2";
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url("./neo-amber/700.woff2") format("woff2"),
       url("data:font/woff2;base64,${font.toString('base64')}") format("woff2");
}
${css.source}`
      },
    },
  }],
  dts: false,
  clean: true,
})
