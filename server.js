// Serves the built site. Run `npm run build` first, then `npm start`.
// It holds no secrets: the contact form talks to Web3Forms from the browser.
import path from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import compression from 'compression'
import express from 'express'
import helmet from 'helmet'

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist')
const port = process.env.PORT || 3000

if (!existsSync(path.join(dist, 'index.html'))) {
  console.error('No build found. Run "npm run build" first.')
  process.exit(1)
}

const app = express()

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        // React writes some styles onto elements directly.
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'blob:'],
        fontSrc: ["'self'", 'data:'],
        // The only outside address the site may contact.
        connectSrc: ["'self'", 'https://api.web3forms.com'],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
  }),
)
app.use(compression())

app.get('/healthz', (_req, res) => res.type('text').send('ok'))

// Only dist/ is ever public. File names in assets/ change with every build,
// so browsers can keep them; everything else is checked on each visit.
app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y', fallthrough: false }))
app.use(express.static(dist, { dotfiles: 'ignore', setHeaders: (res) => res.setHeader('Cache-Control', 'no-cache') }))

app.use((_req, res) => res.status(404).type('text').send('Page not found'))
app.use((err, _req, res, _next) => {
  const status = err.status || 500
  if (status >= 500) console.error(err)
  res.status(status).type('text').send(status === 404 ? 'File not found' : 'Something went wrong')
})

const server = app.listen(port, '0.0.0.0', () => console.log(`Site running on port ${port}`))
process.on('SIGTERM', () => server.close(() => process.exit(0)))
