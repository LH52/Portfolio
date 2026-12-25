import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useInView } from 'framer-motion'
import { findKeywords, listings } from './listings'
import './TenderScanner.css'

export default function TenderScanner() {
  const box = useRef<HTMLDivElement>(null)
  const inView = useInView(box, { amount: 0.4 })
  const [read, setRead] = useState(0)
  const [keywords, setKeywords] = useState(['éclairage', 'lighting', 'luminaire', 'DEL'])
  const [draft, setDraft] = useState('')
  const done = read >= listings.length

  useEffect(() => {
    if (!inView || done) return
    const timer = setTimeout(() => setRead((n) => n + 1), 620)
    return () => clearTimeout(timer)
  }, [inView, read, done])

  const rows = listings.map((listing, i) => {
    const pieces = findKeywords(listing.title, keywords)
    const state = i > read || (i === read && !inView) ? 'waiting' : i === read ? 'reading' : pieces.some((p) => p.hit) ? 'flagged' : 'skipped'
    return { ...listing, pieces, state }
  })
  const flagged = rows.filter((r) => r.state === 'flagged').length

  const add = (e: FormEvent) => {
    e.preventDefault()
    const word = draft.trim()
    if (word && !keywords.some((k) => k.toLowerCase() === word.toLowerCase())) setKeywords([...keywords, word])
    setDraft('')
  }

  return (
    <div className="scanner" ref={box}>
      <div className="scanner-top">
        <ul className="keywords" aria-label="Keywords">
          {keywords.map((word) => (
            <li key={word}>
              <button type="button" onClick={() => setKeywords(keywords.filter((k) => k !== word))} aria-label={`Remove ${word}`}>
                {word}<span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={add}>
          <label className="sr-only" htmlFor="keyword">New keyword</label>
          <input id="keyword" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Try “toiture” or “furniture”" maxLength={30} autoComplete="off" />
          <button className="demo-button" type="submit">Add</button>
        </form>
      </div>

      <ul className="listings">
        {rows.map((row) => (
          <li key={row.id} className={`listing listing-${row.state}`}>
            <span className="listing-text">
              <span className="listing-title">
                {row.state === 'flagged'
                  ? row.pieces.map((p, i) => (p.hit ? <mark key={i}>{p.text}</mark> : p.text))
                  : row.title}
              </span>
              <span className="listing-buyer">{row.buyer}</span>
            </span>
            {row.state === 'flagged' && <span className="listing-flag">Flagged</span>}
          </li>
        ))}
      </ul>

      <div className="scanner-foot">
        <p role="status">{done ? `${flagged} of ${listings.length} listings flagged` : `Reading listing ${read + 1} of ${listings.length}`}</p>
        <button className="demo-button" type="button" onClick={() => setRead(0)} disabled={!done}>Scan again</button>
      </div>
    </div>
  )
}
