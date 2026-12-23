import { heightDefaults, type HeightMode } from './height-field'

const modes = { raise: '抬升', lower: '下挖', smooth: '平滑', flatten: '整平' }
export const heightOptions = { ...heightDefaults }

export const heightCard = `
<section class="as-card as-brush-card" id="as-height-card">
  <details class="as-ground-details" id="as-height-details">
    <summary>⛰ 地形高度 <span id="as-height-range" class="pl-badge">平地</span></summary>
    <div class="as-brush-top-row">
      <button type="button" id="as-height-power" class="as-brush-power" aria-pressed="false">开启高度笔刷 H</button>
    </div>
    <div class="as-brush-modes" role="group" aria-label="高度笔刷模式">
      ${Object.entries(modes).map(([id, label]) => `<button type="button" data-height-mode="${id}">${label}</button>`).join('')}
    </div>
    <label class="as-range-row"><span>半径</span><input type="range" id="as-h-radius" min=".2" max="8" step=".01"><output id="as-h-radius-out"></output></label>
    <label class="as-range-row"><span>强度</span><input type="range" id="as-h-strength" min=".01" max="1" step=".01"><output id="as-h-strength-out"></output></label>
    <label class="as-range-row" id="as-h-target-row"><span>整平高度</span><input type="range" id="as-h-target" min="-8" max="8" step=".01"><output id="as-h-target-out"></output></label>
    <p class="as-height-note" id="as-h-note"></p>
    <div class="as-brush-modes">
      <button type="button" id="as-h-reset">恢复平地</button>
      <button type="button" id="as-h-data">导出地形 JSON</button>
    </div>
    <div class="as-height-scale">
      <label>黑色 (m) <input type="number" id="as-h-low" min="-8" max="8" step=".1" value="-8"></label>
      <label>白色 (m) <input type="number" id="as-h-high" min="-8" max="8" step=".1" value="8"></label>
    </div>
    <div class="as-brush-modes">
      <button type="button" id="as-h-import">导入高度图</button>
      <button type="button" id="as-h-export">导出高度图</button>
    </div>
    <input id="as-h-file" type="file" accept=".png,image/png" hidden>
    <p class="as-height-note">黑白高度仅用于导入。导出为 129 × 129 的 16 位灰度 PNG，黑色 −8 m，白色 +8 m。</p>
  </details>
</section>`

const get = (id: string) => document.getElementById(id) as HTMLInputElement

export function syncHeightControls(active: boolean, enabled: boolean, heights?: number[]) {
  const opts = heightOptions
  get('as-height-card').classList.toggle('is-active', active)
  for (const id of ['as-height-toggle', 'as-height-power']) get(id).setAttribute('aria-pressed', String(active))
  get('as-height-power').textContent = active ? '退出高度笔刷 H' : '开启高度笔刷 H'
  get('as-height-range').textContent = !enabled ? '未启用' : heights ?
    `${(Math.min(...heights) / 1000).toFixed(2)} ~ ${(Math.max(...heights) / 1000).toFixed(2)} m` : '平地'
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-height-mode]'))
    b.setAttribute('aria-pressed', String(b.dataset.heightMode === opts.mode))
  for (const key of ['radius', 'strength', 'target'] as const) {
    const id = 'as-h-' + key
    get(id).value = String(opts[key])
    get(id + '-out').textContent = key === 'strength' ? Math.round(opts[key] * 100) + '%' : opts[key].toFixed(2) + ' m'
  }
  get('as-h-target-row').hidden = opts.mode !== 'flatten'
  get('as-h-note').textContent = !enabled ? '请在下方地块设置中选择草地地块。' :
    '拖动塑形，按住 Shift 反向升降，按 [ / ] 调节半径。草丛与未锁定资产随地面移动。'
  for (const action of ['import', 'export', 'data', 'reset']) get('as-h-' + action).disabled = !enabled
}

export function bindHeightControls(actions: {
  activate(toggle: boolean): void
  sync(): void
  reset(): void
  exportData(): void
  exportPng(): void
  importPng(file: File, black: number, white: number): void
}) {
  for (const id of ['as-height-toggle', 'as-height-power']) get(id).onclick = () => actions.activate(true)
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-height-mode]')) {
    b.onclick = () => {
      heightOptions.mode = b.dataset.heightMode as HeightMode
      actions.activate(false)
    }
  }
  for (const key of ['radius', 'strength', 'target'] as const) {
    const el = get('as-h-' + key)
    el.oninput = () => {
      heightOptions[key] = el.valueAsNumber
      actions.sync()
    }
  }
  get('as-h-reset').onclick = actions.reset
  get('as-h-data').onclick = actions.exportData
  get('as-h-export').onclick = actions.exportPng
  const input = get('as-h-file')
  get('as-h-import').onclick = () => input.click()
  input.onchange = () => {
    const file = input.files?.[0]
    input.value = ''
    if (file) actions.importPng(file, get('as-h-low').valueAsNumber, get('as-h-high').valueAsNumber)
  }
}
