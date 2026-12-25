// Creates the downloadable profile PDF from src/data/content.ts. Needs Google Chrome.
// Run `npm run profile` after changing the content. Set CHROME if Chrome is elsewhere.
import { execFileSync } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createServer } from 'vite'

const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })
const dir = await mkdtemp(join(tmpdir(), 'profile-'))
try {
  const { render } = await vite.ssrLoadModule('/src/profile/Profile.tsx')
  const { contact } = await vite.ssrLoadModule('/src/data/content.ts')
  const css = await readFile('src/profile/profile.css', 'utf8')
  const fonts = [['latin', 'U+0000-00FF,U+2013,U+2014,U+2018-201D'], ['latin-ext', 'U+0100-02FF,U+20A0-20C0']].map(([name, range]) => {
    const file = pathToFileURL(join(process.cwd(), `node_modules/@fontsource-variable/inter-tight/files/inter-tight-${name}-wght-normal.woff2`))
    return `@font-face{font-family:T;src:url("${file}");font-weight:100 900;unicode-range:${range}}`
  }).join('')
  const page = join(dir, 'profile.html')
  await writeFile(page, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Sakthivel Vellaidurai: hospital project consultancy</title><style>${fonts}${css}</style><body>${render()}</body></html>`)
  execFileSync(chrome, ['--headless=new', `--user-data-dir=${join(dir, 'chrome')}`, '--no-first-run', '--allow-file-access-from-files', '--no-pdf-header-footer', '--virtual-time-budget=2000', `--print-to-pdf=${join(process.cwd(), 'public', contact.profile)}`, pathToFileURL(page).href], { stdio: 'ignore', timeout: 40000 })
  const pages = (await readFile(join('public', contact.profile), 'latin1')).match(/\/Type\s*\/Page\b/g)?.length
  if (pages !== 1) throw new Error(`The profile came out as ${pages} pages instead of 1. Shorten the content or tighten src/profile/profile.css.`)
  console.log(`Created public/${contact.profile}`)
} finally {
  await vite.close()
  await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
