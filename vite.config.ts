import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { panchalHospital } from './src/data/hospitals/panchal.js'
import { cityCareHospital } from './src/data/hospitals/demo.js'
import { sumitMultispecialityHospital } from './src/data/hospitals/sumitMultispeciality.js'
import { bougainvilleaHospital } from './src/data/hospitals/bougainvillea.js'
import { panipatHeartHospital } from './src/data/hospitals/panipatheart.js'
import { snHospital } from './src/data/hospitals/snhospital.js'
import { altairHospital } from './src/data/hospitals/altair.js'

const hospitalPreviews = {
  panchal: panchalHospital,
  citycare: cityCareHospital,
  sumitmultispeciality: sumitMultispecialityHospital,
  bougainvillea: bougainvilleaHospital,
  panipatheart: panipatHeartHospital,
  snhospital: snHospital,
  altair: altairHospital,
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/**
 * Generates dist/<hospitalId>/index.html with hospital-specific Open Graph tags
 * so WhatsApp, Telegram, and LinkedIn show custom link previews on GitHub Pages.
 */
function generateHospitalPreviewPages(): Plugin {
  return {
    name: 'generate-hospital-preview-pages',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const templatePath = path.join(distDir, 'index.html')
      if (!fs.existsSync(templatePath)) return

      const baseHtml = fs.readFileSync(templatePath, 'utf-8')

      for (const [id, data] of Object.entries(hospitalPreviews)) {
        const title = escapeHtml(`${data.name} | ${data.tagline}, ${data.brandSubtext}`)
        const ogTitle = escapeHtml(`${data.name} — ${data.address.shortLine}`)
        const description = escapeHtml(
          `${data.name} (${data.address.shortLine}). ${data.tagline}. View departments, doctors, facilities, and book OPD appointments directly on WhatsApp.`
        )

        let html = baseHtml
        html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
        html = html.replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${description}" />`
        )
        html = html.replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:title" content="${ogTitle}" />`
        )
        html = html.replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${description}" />`
        )
        // Rewrite relative asset URLs since this file lives one folder deeper (dist/<id>/index.html)
        html = html.replace(/((?:src|href)=")\.\//g, '$1../')
        // Tell the React app which hospital to render immediately
        html = html.replace(
          '</head>',
          `  <script>window.__HOSPITAL_ID__ = ${JSON.stringify(id)};</script>\n  </head>`
        )

        const outDir = path.join(distDir, id)
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8')
      }
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), generateHospitalPreviewPages()],
})
