import { describe, expect, it, vi } from 'vitest'
import { encode, decode } from 'fast-png'
import { Raycaster, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { heightAt, heightDefaults, sculpt, SIDE, terrainData } from '../src/assembly/height-field'
import { encodeHeightPng, decodeHeightPng } from '../src/assembly/height-png'
import { blankAssemblyScene, parseAssemblyScene, type GrassPaintCluster } from '../src/assembly/spec'
import { buildAssemblyGround } from '../src/assembly/ground'
import { defaultGrassBrushOptions, PaintedGrassLayer } from '../src/assembly/grass-brush'
import { exportGlb } from '../src/export-glb'

describe('Scene terrain', () => {
  it('sculpts in metres, clamps, smooths, flattens, and round trips a scene', () => {
    const scene = blankAssemblyScene(), g = scene.ground
    const opts = { ...heightDefaults, strength: 1 }
    g.heightsMm = sculpt(g, 0, 0, opts)
    expect(heightAt(g, 0, 0)).toBe(.2)
    expect(heightAt(g, 2, 0)).toBe(0)
    g.heightsMm = sculpt(g, 0, 0, { ...opts, mode: 'smooth' })
    expect(heightAt(g, 0, 0)).toBeLessThan(.2)
    g.heightsMm = sculpt(g, 0, 0, { ...opts, mode: 'lower' })
    expect(heightAt(g, 0, 0)).toBeLessThan(0)
    g.heightsMm = sculpt(g, 5, -5, { ...opts, mode: 'flatten', target: 8 })
    g.heightsMm = sculpt(g, 5, -5, opts)
    expect(heightAt(g, 5, -5)).toBe(8)
    expect(heightAt(g, 5.001, -5)).toBe(0)
    expect(parseAssemblyScene(JSON.parse(JSON.stringify(scene))).ground).toEqual(g)
    expect(parseAssemblyScene({ ...scene, ground: { ...g, heightsMm: [1] } }).ground.heightsMm).toBeUndefined()
    expect(() => sculpt(g, 0, 0, { ...opts, radius: NaN })).toThrow()
  })

  it('preserves millimetres in 16-bit PNGs and maps non-square 8-bit inputs', () => {
    const samples = Array.from({ length: SIDE * SIDE }, (_, i) => i % 16001 - 8000)
    const png = encodeHeightPng(samples)
    expect(decode(png)).toMatchObject({ depth: 16, channels: 1, width: SIDE, height: SIDE })
    expect(decodeHeightPng(png)).toEqual(samples)
    const row = encode({ width: 2, height: 1, channels: 1, depth: 8, data: Uint8Array.of(0, 255) })
    const result = decodeHeightPng(row, -1, 3)
    expect([result[0], result[64], result.at(-1)]).toEqual([-1000, 1000, 3000])
    expect(() => decodeHeightPng(row, 1, 0)).toThrow()
    expect(() => decodeHeightPng(new Uint8Array(40))).toThrow()
  })

  it('uses the same triangles for picking, brush grass, scatter, and reloaded GLB', async () => {
    const g = blankAssemblyScene().ground, built = buildAssemblyGround(g)
    const grass = new PaintedGrassLayer(), clusters: GrassPaintCluster[] = []
    g.heightsMm = terrainData(g).heightsMm.map((_, i) => Math.round(800 * Math.cos(i % SIDE * .3) - 400 * Math.sin(i / SIDE)))
    built.refreshHeights!()
    grass.paintAt(clusters, 0, 0, defaultGrassBrushOptions(), g, 256)
    const count = clusters.length
    expect(count).toBeGreaterThan(0)
    grass.fillMeadow(clusters, defaultGrassBrushOptions(), g, 40, 257)
    expect(clusters.length).toBeGreaterThan(count)
    for (const c of clusters) expect(c.y).toBeCloseTo(heightAt(g, c.x, c.z), 6)
    vi.stubGlobal('FileReader', class {
      result?: ArrayBuffer
      onloadend?: () => void
      async readAsArrayBuffer(b: Blob) { this.result = await b.arrayBuffer(); this.onloadend?.() }
    })
    try {
      for (const mode of ['merged', 'separate'] as const) {
        const glb = await exportGlb(built.group, { mode, excludeDecorations: true })
        const { scene } = await new GLTFLoader().parseAsync(await glb.arrayBuffer(), '')
        scene.updateMatrixWorld(true)
        for (const [x, z] of [[0, 0], [-4.97, 3.21], [1.041, -.331], [4.99, -4.99]]) {
          const ray = new Raycaster(new Vector3(x, 10, z), new Vector3(0, -1, 0))
          for (const root of [scene, built.group]) {
            expect(ray.intersectObject(root, true)[0].point.y).toBeCloseTo(heightAt(g, x, z), 5)
          }
        }
      }
      g.heightsMm = undefined
      built.refreshHeights!()
      expect(built.surface!.geometry.type).toBe('BoxGeometry')
    } finally {
      vi.unstubAllGlobals()
      grass.dispose()
      built.dispose()
    }
  })
})
