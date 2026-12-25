import type { CSSProperties, ReactNode } from 'react'
import DemoFrame from '../demos/DemoFrame'
import Workflow from '../demos/Workflow'
import workflowSource from '../demos/pipeline.ts?raw'
import TenderScanner from '../demos/TenderScanner'
import scannerSource from '../demos/listings.ts?raw'
import ContentMatrix from '../demos/ContentMatrix'
import matrixSource from '../demos/snippet.ts?raw'
import BarberHub from '../demos/BarberHub'
import barberSource from '../demos/bookings.ts?raw'
import type { Industry } from '../data/industries'
import { links } from '../data/content'
import './Projects.css'

type ProjectProps = {
  title: string
  made: string
  industry: Industry
  tools: string[]
  file: string
  source: string
  children: ReactNode
  demo: ReactNode
}

function Project({ title, made, industry, tools, file, source, children, demo }: ProjectProps) {
  return (
    <article className="project" style={{ '--accent': `var(--${industry})` } as CSSProperties}>
      <div className="project-text">
        <h3>{title}</h3>
        <p className="project-made">{made}</p>
        <div className="project-body">{children}</div>
        <ul className="tags" aria-label="Skills used">
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
      <div className="project-demo"><DemoFrame file={file} source={source}>{demo}</DemoFrame></div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects you can run</h2>
      <p className="projects-intro">
        The originals belong to the companies I built them for, so I wrote small versions that run right
        here. All the data is made up. Press Code to read the file behind each one.
      </p>

      <Project
        title="Workflow generator"
        made="Inspired by my work in aerospace"
        industry="aerospace"
        tools={['Automation', 'Data pipelines']}
        file="pipeline.ts"
        source={workflowSource}
        demo={<Workflow />}
      >
        <p>
          At Pratt &amp; Whitney Canada, I automate data extraction and the creation of workflows. This is a
          generic example of the idea, with none of the company's data or tools in it.
        </p>
        <p>Choose the steps, run it, and watch a messy parts list get cleaned up.</p>
      </Project>

      <Project
        title="Tender scanner"
        made="Built at Union Light & Decor"
        industry="lighting"
        tools={['Python', 'Selenium']}
        file="listings.ts"
        source={scannerSource}
        demo={<TenderScanner />}
      >
        <p>
          Finding lighting work meant reading through pages of Quebec government contracts. This tool
          collects the listings by itself and flags the ones that mention lighting, in English or French.
        </p>
        <p>Add your own keyword and watch the results change.</p>
      </Project>

      <Project
        title="Content Matrix"
        made="Built at Ubisoft"
        industry="games"
        tools={['React', 'Node.js', 'Express.js', 'MongoDB']}
        file="snippet.ts"
        source={matrixSource}
        demo={<ContentMatrix />}
      >
        <p>
          One email can go out in many languages. Content Matrix keeps every version in one
          grid, tracks what changed, and writes the code snippet for you.
        </p>
        <p>Edit any cell. The arrow keys move you around, like in a spreadsheet.</p>
      </Project>

      <Project
        title="BarberHub"
        made="Freelance project"
        industry="grooming"
        tools={['React Native', 'Expo', 'Firebase']}
        file="bookings.ts"
        source={barberSource}
        demo={<BarberHub />}
      >
        <p>
          A mobile app where clients book, barbers run their day, and shops sell their products. Everyone
          sees the same schedule in real time.
        </p>
        <p>Book a time on the phone and it appears on the barber's side.</p>
      </Project>

      <div className="also">
        <h3>Also on my bench</h3>
        <p>
          An ARP spoofing monitor that spots devices pretending to be someone else on a local network, built
          with Python, Scapy, FastAPI and React.
        </p>
        <a className="button" href={links.github} target="_blank" rel="noreferrer">See my GitHub</a>
      </div>
    </section>
  )
}
