import { useRef, useState, type KeyboardEvent } from 'react'
import { languages as allLanguages, toAmpscript, type Row } from './snippet'
import './ContentMatrix.css'

const start: Row[] = [
  { field: 'Subject', cells: ['Your weekend starts now', 'Votre week-end commence', 'Tu fin de semana empieza ya'] },
  { field: 'Headline', cells: ['Double XP until Monday', "Double XP jusqu'à lundi", 'Doble XP hasta el lunes'] },
  { field: 'Button', cells: ['Play now', 'Jouer', 'Jugar'] },
  { field: 'Footer', cells: ['See you in game', 'On se voit en jeu', ''] },
]
const extraFields = ['Preheader', 'Offer', 'Legal']

export default function ContentMatrix() {
  const grid = useRef<HTMLTableElement>(null)
  const [rows, setRows] = useState(start)
  const [active, setActive] = useState(0)
  const languages = allLanguages.slice(0, rows[0].cells.length)
  const isChanged = (r: number, c: number) => rows[r].cells[c] !== (start[r]?.cells[c] ?? '')
  const changes = rows.reduce((sum, row, r) => sum + row.cells.filter((_, c) => isChanged(r, c)).length, 0)
  const untouched = changes === 0 && rows.length === start.length && languages.length === start[0].cells.length

  const edit = (r: number, c: number, value: string) =>
    setRows(rows.map((row, i) => (i === r ? { ...row, cells: row.cells.map((cell, j) => (j === c ? value : cell)) } : row)))

  const move = (e: KeyboardEvent<HTMLInputElement>, r: number, c: number) => {
    const { selectionStart, selectionEnd, value } = e.currentTarget
    const all = selectionStart === 0 && selectionEnd === value.length
    let next: [number, number] | null = null
    if (e.key === 'ArrowUp') next = [r - 1, c]
    if (e.key === 'ArrowDown' || e.key === 'Enter') next = [r + 1, c]
    if (e.key === 'ArrowLeft' && (all || selectionEnd === 0)) next = [r, c - 1]
    if (e.key === 'ArrowRight' && (all || selectionStart === value.length)) next = [r, c + 1]
    const cell = next && grid.current?.querySelector<HTMLInputElement>(`[data-cell="${next.join('-')}"]`)
    if (!cell) return
    e.preventDefault()
    cell.focus()
    cell.select()
  }

  return (
    <div className="matrix">
      <div className="matrix-bar">
        <button className="demo-button" type="button" disabled={rows.length >= start.length + extraFields.length}
          onClick={() => setRows([...rows, { field: extraFields[rows.length - start.length], cells: languages.map(() => '') }])}>
          Add row
        </button>
        <button className="demo-button" type="button" disabled={languages.length >= allLanguages.length}
          onClick={() => setRows(rows.map((row) => ({ ...row, cells: [...row.cells, ''] })))}>
          Add language
        </button>
        <p role="status">{changes === 0 ? 'No changes' : changes === 1 ? '1 cell changed' : `${changes} cells changed`}</p>
        <button className="matrix-reset" type="button" disabled={untouched} onClick={() => { setRows(start); setActive(0) }}>Reset</button>
      </div>

      <div className="matrix-scroll">
        <table ref={grid}>
          <thead>
            <tr>
              <th scope="col">Field</th>
              {languages.map((l) => <th scope="col" key={l}>{l}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row.field} className={r === active ? 'is-active' : undefined}>
                <th scope="row">{row.field}</th>
                {row.cells.map((cell, c) => (
                  <td key={c} className={isChanged(r, c) ? 'is-changed' : undefined}>
                    <input
                      data-cell={`${r}-${c}`}
                      aria-label={`${row.field}, ${languages[c]}`}
                      value={cell}
                      placeholder="Empty"
                      autoComplete="off"
                      onFocus={() => setActive(r)}
                      onChange={(e) => edit(r, c, e.target.value)}
                      onKeyDown={(e) => move(e, r, c)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <pre className="matrix-code" tabIndex={0} aria-label={`Generated code for ${rows[active].field}`}>{toAmpscript(rows[active])}</pre>
    </div>
  )
}
