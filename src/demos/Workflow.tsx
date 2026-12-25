import { useEffect, useState } from 'react'
import { runWorkflow, steps, type StepId } from './pipeline'
import './Workflow.css'

const all = Object.keys(steps) as StepId[]

export default function Workflow() {
  const [chosen, setChosen] = useState<StepId[]>(['clean', 'dedupe', 'convert', 'flag'])
  const [stage, setStage] = useState(0)
  const [running, setRunning] = useState(false)
  const stages = runWorkflow(chosen)
  const rows = stages[Math.min(stage, chosen.length)]
  const finished = !running && stage === chosen.length && stage > 0

  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      if (stage >= chosen.length) setRunning(false)
      else setStage(stage + 1)
    }, 650)
    return () => clearTimeout(timer)
  }, [running, stage, chosen.length])

  const toggle = (id: StepId) => {
    // Steps always run in the same sensible order.
    setChosen(all.filter((s) => (s === id ? !chosen.includes(s) : chosen.includes(s))))
    setStage(0)
    setRunning(false)
  }

  const nodes = ['Read file', ...chosen.map((id) => steps[id].name)]

  return (
    <div className="workflow">
      <fieldset className="workflow-steps">
        <legend>Steps</legend>
        {all.map((id) => (
          <label key={id}>
            <input type="checkbox" checked={chosen.includes(id)} onChange={() => toggle(id)} />
            {steps[id].name}
          </label>
        ))}
      </fieldset>

      <ol className="workflow-graph" aria-label="Generated workflow">
        {nodes.map((name, i) => (
          <li key={name} className={i < stage || finished ? 'is-done' : i === stage && running ? 'is-active' : i === 0 && stage === 0 ? 'is-ready' : undefined}>
            <span className="workflow-name">{name}</span>
            <span className="workflow-count">{i <= stage ? `${stages[i].length} rows` : 'Waiting'}</span>
          </li>
        ))}
      </ol>

      <div className="workflow-table">
        <table>
          <thead><tr><th scope="col">Part</th><th scope="col">Length</th><th scope="col">Stock</th><th scope="col">Note</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={r.note ? 'is-flagged' : undefined}>
                <td>{r.id || <em>Missing</em>}</td><td>{r.length}</td><td>{r.stock}</td><td>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="workflow-foot">
        <p role="status">{running ? `Running ${nodes[stage]}` : finished ? `Done. ${stages[0].length} rows in, ${rows.length} out.` : 'Ready to run'}</p>
        <button
          type="button"
          className="demo-button demo-button-solid"
          disabled={running || chosen.length === 0}
          onClick={() => { setStage(0); setRunning(true) }}
        >
          {finished ? 'Run again' : 'Run workflow'}
        </button>
      </div>
    </div>
  )
}
