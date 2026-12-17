import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))

// Resolve lazily. A packaged MCP server can connect without Node dependencies.
export function resolveElectronExecutable(projectRoot = root) {
  const pkg = join(projectRoot, 'node_modules', 'electron')
  if (!existsSync(join(pkg, 'shared-runtime.cjs'))) {
    throw new Error('Run pnpm install --frozen-lockfile before launching Electron from source.')
  }
  const command = createRequire(join(projectRoot, 'package.json'))(pkg)
  return { command, argsPrefix: [] }
}
