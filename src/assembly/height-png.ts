import { decode, encode } from 'fast-png'
import { LIMIT, SIDE, validHeights } from './height-field'

// Fixed scale keeps separate exports comparable, including entirely flat terrain.
export function encodeHeightPng(heights: number[]) {
  if (!validHeights(heights)) throw new Error('高度数据无效')
  const data = Uint16Array.from(heights, h => Math.round((h + LIMIT) * 65535 / (LIMIT * 2)))
  return encode({ width: SIDE, height: SIDE, depth: 16, channels: 1, data })
}

export function decodeHeightPng(bytes: Uint8Array, black = -8, white = 8) {
  if (!Number.isFinite(black) || !Number.isFinite(white) || black >= white || black < -8 || white > 8)
    throw new Error('黑色高度必须小于白色高度，范围为 −8 至 8 米')
  if (bytes.length < 33 || bytes.length > 32 * 1024 * 1024) throw new Error('请使用 32 MB 以内的 PNG')
  const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  if (header.getUint32(16) > 4096 || header.getUint32(20) > 4096) throw new Error('高度图边长不可超过 4096 像素')
  const { width, height, depth, channels, data, palette } = decode(bytes, { checkCrc: true })
  if (!width || !height || (depth !== 8 && depth !== 16) || palette)
    throw new Error('请使用 8 或 16 位灰度 PNG')
  const max = depth === 8 ? 255 : 65535
  const pixel = (x: number, y: number) => {
    const i = (y * width + x) * channels
    return channels < 3 ? data[i] : .2126 * data[i] + .7152 * data[i + 1] + .0722 * data[i + 2]
  }
  return Array.from({ length: SIDE * SIDE }, (_, i) => {
    const u = i % SIDE * (width - 1) / (SIDE - 1), v = Math.floor(i / SIDE) * (height - 1) / (SIDE - 1)
    const x = Math.floor(u), y = Math.floor(v)
    const row = (j: number) => pixel(x, j) * (1 - u + x) + pixel(Math.ceil(u), j) * (u - x)
    const gray = row(y) * (1 - v + y) + row(Math.ceil(v)) * (v - y)
    return Math.round(1000 * (black + (white - black) * gray / max)) || 0
  })
}
