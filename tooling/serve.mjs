import { createServer } from 'node:http'
import { join } from 'node:path'
import { createMiddlewareRunner, serveStaticFile } from '../electron/app-server.mjs'
import { attachBlenderBridgeMiddleware } from '../scripts/blender-bridge-plugin.mjs'
import { attachPresetsMiddleware } from '../scripts/presets-plugin.mjs'
import { attachTexturesMiddleware } from '../scripts/textures-plugin.mjs'
import { root } from './profiles.mjs'
import { setup } from './setup.mjs'

const args = process.argv.slice(2)
const port = (args[0] === '--port' ? args[1] : args[0]) ?? '7006'
if (!/^[1-9]\d{0,4}$/.test(port) || Number(port) > 65535) throw new Error('Invalid port')
setup('prepare')

// Use the same local APIs as the Vite preview, without exposing the desktop MCP bridge.
const runner = createMiddlewareRunner()
attachPresetsMiddleware(runner, root)
attachTexturesMiddleware(runner, root)
attachBlenderBridgeMiddleware(runner, root, { projectRoot: root })
const host = '127.0.0.1'
const url = 'http://' + host + ':' + port + '/'
const allowed = new Set([new URL(url).host, new URL(url.replace(host, 'localhost')).host])
createServer((req, res) => {
  if (!allowed.has(req.headers.host)) return res.writeHead(403).end()
  runner.run(req, res, () => {
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end()
    if (req.url === '/' || req.url.startsWith('/?')) req.url = '/index.html'
    serveStaticFile(join(root, 'dist'), req, res)
  })
}).listen(Number(port), host, () => console.log('VegetationStudio ' + url))
