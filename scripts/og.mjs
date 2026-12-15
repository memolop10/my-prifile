/**
 * Genera `public/og.png` a partir de `scripts/og-image.html`.
 *
 * La imagen de Open Graph es la tarjeta que arman LinkedIn, WhatsApp y Slack
 * al pegar el enlace del sitio. Se genera con el Chrome ya instalado en lugar
 * de añadir Puppeteer al proyecto: es una captura de 1200x630 que se regenera
 * cuando cambia el texto del hero, no una dependencia de build.
 *
 *   npm run og
 */

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const source = join(root, 'scripts', 'og-image.html')
const output = join(root, 'public', 'og.png')

/** Rutas habituales del navegador por sistema. La primera que exista gana. */
const candidates = {
  win32: [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ],
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  ],
  linux: ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'],
}

const browser =
  process.env.CHROME_PATH ?? (candidates[process.platform] ?? []).find((p) => existsSync(p))

if (!browser) {
  console.error(
    'No encontré Chrome ni Edge. Indica la ruta con la variable CHROME_PATH.',
  )
  process.exit(1)
}

execFileSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    // Sin esto, una pantalla a 125% o 150% multiplica el tamaño de la captura.
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    // Las fuentes vienen de Google Fonts: hay que darles tiempo a cargar.
    '--virtual-time-budget=10000',
    // Perfil aparte, o falla si el Chrome del usuario ya está abierto.
    `--user-data-dir=${mkdtempSync(join(tmpdir(), 'og-'))}`,
    `--screenshot=${output}`,
    pathToFileURL(source).href,
  ],
  { stdio: 'inherit' },
)

console.log(`public/og.png generado desde ${source}`)
