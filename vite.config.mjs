import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projectCatalog } from './src/projects.ts'
import { name, pages } from './src/site.ts'

const socialImage = '/images/social.jpg'
const publishedProjects = projectCatalog.filter(project => project.status === 'published')

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function productionPages(siteUrl, resumeUrl) {
  return {
    name: 'portfolio-production-pages',
    apply: 'build',
    async closeBundle() {
      const routeData = {
        ...pages,
        ...Object.fromEntries(publishedProjects.map(project => [
          `/work/${project.slug}`,
          { title: project.title, description: project.summary, image: project.image },
        ])),
      }
      const index = await readFile('dist/index.html', 'utf8')
      const toUrl = path => siteUrl ? new URL(path, siteUrl).href : path
      for (const [route, page] of Object.entries(routeData)) {
        const title = escapeHtml(route === '/' ? page.title : `${page.title} | ${name}`)
        const description = escapeHtml(page.description)
        const output = route === '/' ? 'dist/index.html' : `dist${route}.html`
        const html = index
          .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
          .replace(/(name="description" content=")[^"]*/, (_, prefix) => prefix + description)
          .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + title)
          .replace(/(property="og:description" content=")[^"]*/, (_, prefix) => prefix + description)
          .replace(/(property="og:url" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(toUrl(route)))
          .replace(/(property="og:image" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(toUrl(page.image ?? socialImage)))
          .replace(/(name="robots" content=")[^"]*/, (_, prefix) => prefix + (route === '/404' ? 'noindex, nofollow' : 'index, follow'))
        await mkdir(dirname(output), { recursive: true })
        await writeFile(output, html)
      }
      const assets = ['/favicon.svg', socialImage, ...publishedProjects.flatMap(project => project.image?.startsWith('/images/') ? [project.image] : [])]
      if (resumeUrl === '/resume.pdf') assets.push(resumeUrl)
      for (const path of new Set(assets)) {
        const output = resolve('dist', '.' + path)
        await mkdir(dirname(output), { recursive: true })
        await copyFile(resolve('public', '.' + path), output)
      }
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const hostname = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = env.VITE_SITE_URL || (hostname ? `https://${hostname}` : '')
  return {
    publicDir: command === 'build' ? false : 'public',
    define: { __PUBLISHED_PROJECTS__: JSON.stringify(publishedProjects) },
    plugins: [react(), tailwindcss(), productionPages(siteUrl, env.VITE_RESUME_URL?.trim() || '/resume.pdf')],
  }
})
