export type Row = { field: string; cells: string[] }

export const languages = ['English', 'French', 'Spanish', 'German', 'Italian']
const codes = ['en', 'fr', 'es', 'de', 'it']

// Turns one row of the grid into the AMPscript an email needs.
export function toAmpscript({ field, cells }: Row) {
  const filled = cells
    .map((text, i) => ({ text, code: codes[i] }))
    .filter((cell) => cell.text.trim())
  if (!filled.length) return 'Fill in a cell to see its code.'

  const lines = filled.map(({ text, code }, i) => {
    const quoted = text.replace(/"/g, '""')
    return `${i ? 'ELSEIF' : 'IF'} @lang == "${code}" THEN
  SET @${field.toLowerCase()} = "${quoted}"`
  })
  return `%%[\n${lines.join('\n')}\nENDIF\n]%%`
}
