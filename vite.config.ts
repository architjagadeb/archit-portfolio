import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { GET as getContributions } from './api/contributions'
import { PROJECTS } from './src/data/projects'

const SITE_URL = 'https://architjagadeb.vercel.app'

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Writes /work/<slug>/index.html for each project, with its own title and link preview. */
function projectPages(): Plugin {
  let outDir = ''
  return {
    name: 'project-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const shell = readFileSync(join(outDir, 'index.html'), 'utf8')
      for (const project of PROJECTS) {
        const title = escape(`${project.name} | Archit Jagadeb`)
        const summary = escape(project.summary)
        const url = `${SITE_URL}/work/${project.slug}`
        const head = [
          `<title>${title}</title>`,
          `<meta name="description" content="${summary}" />`,
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:type" content="article" />`,
          `<meta property="og:title" content="${title}" />`,
          `<meta property="og:description" content="${summary}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${SITE_URL}${project.images[0].src}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
        ].join('\n    ')
        const html = shell
          .replace(/\s*<!-- Link preview.*?-->/s, '')
          .replace(/\s*<meta (?:name="description"|name="twitter:|property="og:)[^>]*>/g, '')
          .replace(/<title>.*?<\/title>/s, () => head)
        const dir = join(outDir, 'work', project.slug)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }
    },
  }
}

/** Vercel runs the files in /api on the live site. This does the same for the local preview. */
function localApi(): Plugin {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/contributions', async (_req, res) => {
        const response = await getContributions()
        res.statusCode = response.status
        res.setHeader('Content-Type', 'application/json')
        res.end(await response.text())
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), projectPages(), localApi()],
})
