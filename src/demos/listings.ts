export type Listing = { id: number; title: string; buyer: string }

// Invented examples. No real contracts or buyers.
export const listings: Listing[] = [
  { id: 1, title: 'Déneigement des stationnements municipaux', buyer: 'Ville de Rivebois' },
  { id: 2, title: "Remplacement de l'éclairage au gymnase", buyer: 'Centre scolaire des Érables' },
  { id: 3, title: 'Supply of office furniture', buyer: 'Clearwater Health Network' },
  { id: 4, title: 'LED lighting for the arena parking lot', buyer: 'Town of Pinehurst' },
  { id: 5, title: 'Réfection de la toiture, pavillon B', buyer: 'Collège du Fleuve' },
  { id: 6, title: 'Achat de luminaires pour la bibliothèque', buyer: 'Ville de Saint-Orient' },
  { id: 7, title: "Services d'entretien paysager", buyer: 'Office des parcs du Nord' },
  { id: 8, title: 'Conversion au DEL des lampadaires de rue', buyer: 'Municipalité de Valpré' },
]

const plain = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export type Piece = { text: string; hit: boolean }

// Splits a title around the keywords it contains. Accents and capitals don't
// matter, and only whole words count, so "DEL" does not match "délai".
export function findKeywords(title: string, keywords: string[]): Piece[] {
  const source = title.normalize('NFC')
  const text = plain(source)
  const terms = keywords
    .map((k) => plain(k.trim()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
  if (!terms.length) return [{ text: source, hit: false }]

  const pattern = new RegExp(`(?:${terms.join('|')})[sx]?(?![a-z0-9])`, 'g')
  const pieces: Piece[] = []
  let end = 0
  for (const match of text.matchAll(pattern)) {
    if (/[a-z0-9]/.test(text[match.index - 1] ?? '')) continue
    if (match.index > end) pieces.push({ text: source.slice(end, match.index), hit: false })
    end = match.index + match[0].length
    pieces.push({ text: source.slice(match.index, end), hit: true })
  }
  if (end < source.length) pieces.push({ text: source.slice(end), hit: false })
  return pieces
}
