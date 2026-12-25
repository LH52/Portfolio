import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks/useMedia'

export default function TypedRole({ words }: { words: string[] }) {
  const still = useReducedMotion()
  const [state, setState] = useState({ word: 0, length: 0, deleting: false })
  const word = words[state.word]

  useEffect(() => {
    if (still) return
    const full = state.length === word.length
    const delay = full && !state.deleting ? 1600 : state.deleting ? 35 : 75
    const timer = setTimeout(() => {
      setState((s) => {
        if (!s.deleting) return s.length < word.length ? { ...s, length: s.length + 1 } : { ...s, deleting: true }
        if (s.length > 0) return { ...s, length: s.length - 1 }
        return { word: (s.word + 1) % words.length, length: 0, deleting: false }
      })
    }, delay)
    return () => clearTimeout(timer)
  }, [state, still, word, words.length])

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">{still ? words[0] : word.slice(0, state.length)}</span>
      <span className="caret" aria-hidden="true" />
    </>
  )
}
