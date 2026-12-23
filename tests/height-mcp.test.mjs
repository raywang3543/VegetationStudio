import { describe, expect, it, vi } from 'vitest'
import { executeMcpTool } from '../mcp/tools.mjs'

describe('Scene height MCP', () => {
  it('passes brush settings and writes matching terrain and lighting beside the GLB', async () => {
    const stamp = vi.fn()
    const scene = {
      heightBrush: { stamp, sample: () => 1.4 },
      stats: () => ({}),
      exportGlbBase64: (_, lighting, terrain) => ({
        base64: 'Z2xURg==', lighting: lighting && { version: 1 }, terrain: terrain && { size: 10 },
      }),
    }
    const files = new Map()
    const bridge = async (action, args) => {
      if (action === 'status') return { workbench: 'scene' }
      if (action === 'eval') return Function('window', 'return ' + args.code)({ __sceneStudio: scene })
      if (action === 'writeExportFile') {
        const path = args.outputPath ?? 'map.glb'
        const buf = Buffer.from(args.base64, 'base64')
        files.set(path, buf.toString())
        return { path, bytes: buf.length }
      }
      throw new Error(action)
    }
    const result = await executeMcpTool('scene_grass_and_terrain', {
      x: -2, z: 3, heightAction: 'flatten', heightOptions: { target: 1.4 },
    }, bridge)
    expect(stamp).toHaveBeenCalledWith(-2, 3, { mode: 'flatten', target: 1.4 })
    expect(result.height).toBe(1.4)
    const saved = await executeMcpTool('scene_export_glb', { includeTerrain: true, includeLighting: true }, bridge)
    expect(saved.terrainPath).toBe('map.terrain.json')
    expect(JSON.parse(files.get(saved.terrainPath))).toEqual({ size: 10 })
    expect(saved.lightingPath).toBe('map.lighting.json')
  })
})
