import { beyondClass, education } from '../data/content'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div>
        <h2>Education</h2>
        <ul className="degrees">
          {education.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
              <p className="degree-dates">{item.dates}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="beyond">
        <h3>Beyond class</h3>
        <dl>
          {beyondClass.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
