export type Part = { id: string; length: string; stock: number; note?: string }

// Invented rows, messy on purpose.
export const raw: Part[] = [
  { id: ' ax-104', length: '4.2 in', stock: 12 },
  { id: 'AX-104', length: '4.2 in', stock: 12 },
  { id: 'bk-220 ', length: '88 mm', stock: 3 },
  { id: '', length: '10 mm', stock: 40 },
  { id: 'CF-019', length: '1.5 in', stock: 7 },
  { id: 'dn-771', length: '36 mm', stock: 58 },
  { id: 'BK-220', length: '88 mm', stock: 3 },
]

export const steps = {
  clean: {
    name: 'Clean IDs',
    run: (rows: Part[]) =>
      rows.map((r) => ({ ...r, id: r.id.trim().toUpperCase() })).filter((r) => r.id),
  },
  dedupe: {
    name: 'Remove duplicates',
    run: (rows: Part[]) => rows.filter((r, i) => rows.findIndex((x) => x.id === r.id) === i),
  },
  convert: {
    name: 'Convert to mm',
    run: (rows: Part[]) =>
      rows.map((r) =>
        r.length.endsWith('in') ? { ...r, length: `${(parseFloat(r.length) * 25.4).toFixed(1)} mm` } : r,
      ),
  },
  flag: {
    name: 'Flag low stock',
    run: (rows: Part[]) => rows.map((r) => (r.stock < 10 ? { ...r, note: 'Reorder' } : r)),
  },
}

export type StepId = keyof typeof steps

// Builds the workflow from the chosen steps and keeps every stage of it.
export function runWorkflow(chosen: StepId[]) {
  const stages = [raw]
  for (const id of chosen) stages.push(steps[id].run(stages[stages.length - 1]))
  return stages
}
