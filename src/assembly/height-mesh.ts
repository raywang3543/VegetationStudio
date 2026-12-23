import { BufferGeometry, Float32BufferAttribute } from 'three'
import { SIDE } from './height-field'

// Keep the original slab's material slots. Duplicate the rim for sharp normals
// between the editable top, the four vertical skirts and the flat underside.
export class HeightMeshGeometry extends BufferGeometry {
  private readonly rim: number[] = []
  private readonly bottom: number[] = []

  constructor(size: number) {
    super()
    const last = SIDE - 1
    const positions: number[] = [], uv: number[] = [], indices: number[] = []
    const vertex = (col: number, row: number, u: number, v: number) => {
      const index = positions.length / 3
      positions.push((col / last - .5) * size, 0, (row / last - .5) * size)
      uv.push(u, v)
      return index
    }
    for (let z = 0; z < SIDE; z++) {
      for (let x = 0; x < SIDE; x++) {
        const a = vertex(x, z, x / last, 1 - z / last)
        if (x < last && z < last) indices.push(a, a + SIDE, a + 1, a + 1, a + SIDE, a + SIDE + 1)
      }
    }
    this.addGroup(0, indices.length, 2)
    for (const [start, step] of [[0, 1], [last, SIDE], [SIDE * SIDE - 1, -1], [SIDE * last, -SIDE]]) {
      const offset = indices.length
      for (let i = 0; i < SIDE; i++) {
        const k = start + step * i
        this.rim.push(k)
        const a = vertex(k % SIDE, Math.floor(k / SIDE), i / last, 1)
        this.bottom.push(vertex(k % SIDE, Math.floor(k / SIDE), i / last, 0))
        if (i < last) indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3)
      }
      this.addGroup(offset, indices.length - offset, 0)
    }
    const b = positions.length / 3
    for (const [x, z] of [[0, 0], [last, 0], [0, last], [last, last]])
      this.bottom.push(vertex(x, z, x / last, z / last))
    this.addGroup(indices.length, 6, 3)
    indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2)
    this.setAttribute('position', new Float32BufferAttribute(positions, 3))
    this.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    this.setIndex(indices)
  }

  update(heights: number[], thickness: number) {
    const pos = this.getAttribute('position')
    let floor = 0
    for (let i = 0; i < heights.length; i++) {
      const y = heights[i] / 1000
      pos.setY(i, y)
      floor = Math.min(floor, y)
    }
    this.rim.forEach((k, i) => pos.setY(SIDE * SIDE + i * 2, heights[k] / 1000))
    for (const i of this.bottom) pos.setY(i, floor - thickness)
    pos.needsUpdate = true
    this.computeVertexNormals()
    this.computeBoundingBox()
    this.computeBoundingSphere()
  }
}
