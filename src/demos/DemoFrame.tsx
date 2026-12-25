import { useState, type ReactNode } from 'react'
import Code from '../components/Code'

type Props = { file: string; source: string; children: ReactNode }

// A small editor window. "Code" shows the real file the demo is running.
export default function DemoFrame({ file, source, children }: Props) {
  const [view, setView] = useState<'demo' | 'code'>('demo')
  return (
    <div className="demo">
      <div className="demo-bar">
        <span className="mono">{file}</span>
        <div role="group" aria-label={`View for ${file}`}>
          <button type="button" aria-pressed={view === 'demo'} onClick={() => setView('demo')}>Demo</button>
          <button type="button" aria-pressed={view === 'code'} onClick={() => setView('code')}>Code</button>
        </div>
      </div>
      <div className="demo-body">
        {/* The demo stays mounted so its state survives a look at the code. */}
        <div inert={view === 'code'} className={view === 'code' ? 'demo-live is-hidden' : 'demo-live'}>{children}</div>
        {view === 'code' && (
          <pre className="demo-source" tabIndex={0} aria-label={`Source of ${file}`}><Code text={source.replace(/\r/g, '').trim()} /></pre>
        )}
      </div>
    </div>
  )
}
