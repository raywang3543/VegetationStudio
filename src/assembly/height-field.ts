// Samples are signed millimetres, row major from (-X,-Z) to (+X,+Z).
// The same triangle diagonal is used for rendering, picking and gameplay.
import type { AssemblyGroundSpec } from './spec'

export const SIDE = 129
const LAST = SIDE - 1
export const LIMIT = 8000
export type HeightMode = 'raise' | 'lower' | 'smooth' | 'flatten'
export interface HeightOptions {
  mode: HeightMode
  radius: number
  strength: number
  target: number
}
export const heightDefaults: HeightOptions = { mode: 'raise', radius: 1.2, strength: .45, target: 0 }

export function validHeights(data: unknown): data is number[] {
  return Array.isArray(data) && data.length === SIDE * SIDE &&
    data.every(v => Number.isInteger(v) && Math.abs(v) <= LIMIT)
}

export function supportsHeight(g: AssemblyGroundSpec) {
  return g.style === 'diorama-meadow' || g.style === 'diorama-path'
}

export function heightAt(g: AssemblyGroundSpec, x: number, z: number): number {
  const h = g.heightsMm
  if (!h || !supportsHeight(g) || Math.max(Math.abs(x), Math.abs(z)) > g.size / 2) return 0
  const u = (x / g.size + .5) * LAST, v = (z / g.size + .5) * LAST
  const col = Math.min(LAST - 1, Math.floor(u)), row = Math.min(LAST - 1, Math.floor(v))
  const i = row * SIDE + col, a = u - col, b = v - row
  return (a + b <= 1
    ? h[i] * (1 - a - b) + h[i + 1] * a + h[i + SIDE] * b
    : h[i + SIDE + 1] * (a + b - 1) + h[i + SIDE] * (1 - a) + h[i + 1] * (1 - b)) / 1000
}

// Return a new grid so assets can follow the exact change beneath their pivot.
export function sculpt(g: AssemblyGroundSpec, x: number, z: number, opts: HeightOptions) {
  const { radius, strength, target, mode } = opts
  if (!supportsHeight(g) || ![x, z, radius, strength, target].every(Number.isFinite) ||
      radius < .2 || radius > 8 || strength < .01 || strength > 1 || Math.abs(target) > LIMIT / 1000 ||
      !['raise', 'lower', 'flatten', 'smooth'].includes(mode)) throw new Error('地形或高度笔刷参数无效')
  const old = g.heightsMm ?? new Array<number>(SIDE * SIDE).fill(0)
  const next = old.slice()
  const step = g.size / LAST
  const cx = x / step + LAST / 2, cz = z / step + LAST / 2, r = radius / step
  let changed = false
  for (let j = Math.max(0, Math.ceil(cz - r)); j <= Math.min(LAST, cz + r); j++) {
    for (let i = Math.max(0, Math.ceil(cx - r)); i <= Math.min(LAST, cx + r); i++) {
      const t = 1 - Math.hypot(i - cx, j - cz) / r
      if (t <= 0) continue
      const weight = strength * t * t * (3 - 2 * t)
      const k = j * SIDE + i
      let delta = mode === 'raise' ? 200 : -200
      if (mode === 'flatten') delta = target * 1000 - old[k]
      if (mode === 'smooth') {
        let sum = 0, count = 0
        for (let b = Math.max(0, j - 2); b <= Math.min(LAST, j + 2); b++) {
          for (let a = Math.max(0, i - 2); a <= Math.min(LAST, i + 2); a++) {
            sum += old[b * SIDE + a]
            count++
          }
        }
        delta = sum / count - old[k]
      }
      next[k] = Math.max(-LIMIT, Math.min(LIMIT, Math.round(old[k] + weight * delta))) || 0
      if (next[k] !== old[k]) changed = true
    }
  }
  return changed ? next : undefined
}

export function terrainData(g: AssemblyGroundSpec) {
  if (!supportsHeight(g)) throw new Error('请先选择草地地块')
  return { version: 1, size: g.size, resolution: SIDE, heightsMm: g.heightsMm ?? new Array(SIDE * SIDE).fill(0) }
}
