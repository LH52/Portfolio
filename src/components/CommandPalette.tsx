import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { links } from '../data/content'
import { industries, type Industry } from '../data/industries'
import './CommandPalette.css'

type Command = { name: string; hint: string; run: () => void }
type Props = { onClose: () => void; onIndustry: (industry: Industry) => void }

const go = (id: string) => {
  document.getElementById(id)?.scrollIntoView()
  history.replaceState(null, '', `#${id}`)
}

export default function CommandPalette({ onClose, onIndustry }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  const commands: Command[] = [
    ...['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'].map((name) => ({
      name, hint: 'Section', run: () => go(name.toLowerCase()),
    })),
    ...industries.map((i) => ({
      name: `Show ${i.tab.toLowerCase()} scene`, hint: 'Landing', run: () => { onIndustry(i.id); go('home') },
    })),
    { name: 'Send me an email', hint: 'Contact form', run: () => { go('contact'); document.getElementById('contact-name')?.focus({ preventScroll: true }) } },
    { name: 'Open GitHub', hint: 'New tab', run: () => void window.open(links.github, '_blank', 'noopener') },
    { name: 'Open LinkedIn', hint: 'New tab', run: () => void window.open(links.linkedin, '_blank', 'noopener') },
  ]
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const results = commands.filter((c) => words.every((w) => c.name.toLowerCase().includes(w)))
  const current = Math.min(index, results.length - 1)

  const choose = (command: Command) => {
    // Close first, so the page can scroll again.
    dialog.current?.close()
    command.run()
  }

  const onKey = (e: KeyboardEvent) => {
    if (!results.length) return
    if (e.key === 'ArrowDown') setIndex((current + 1) % results.length)
    else if (e.key === 'ArrowUp') setIndex((current - 1 + results.length) % results.length)
    else if (e.key === 'Enter') choose(results[current])
    else return
    e.preventDefault()
  }

  return (
    <dialog
      ref={dialog}
      className="palette"
      aria-label="Go to"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
    >
      <div className="palette-box">
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results.length ? `command-${current}` : undefined}
          aria-label="Search sections and actions"
          placeholder="Search sections and actions"
          value={query}
          autoComplete="off"
          spellCheck="false"
          onChange={(e) => { setQuery(e.target.value); setIndex(0) }}
          onKeyDown={onKey}
        />
        <ul id="palette-list" role="listbox" aria-label="Results">
          {results.map((c, i) => (
            <li
              key={c.name}
              id={`command-${i}`}
              role="option"
              aria-selected={i === current}
              ref={i === current ? (el) => el?.scrollIntoView({ block: 'nearest', behavior: 'instant' }) : undefined}
              onPointerMove={() => i !== current && setIndex(i)}
              onClick={() => choose(c)}
            >
              {c.name}<span>{c.hint}</span>
            </li>
          ))}
        </ul>
        {!results.length && <p>Nothing matches “{query}”. Try “projects” or “email”.</p>}
      </div>
    </dialog>
  )
}
