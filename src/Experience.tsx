import './Experience.css'
import PrattWhitneyLogo from './assets/PrattWhitney.webp'

type Job = {
  role: string;
  company: string;
  logo: string;
  location: string;
  dates: string;
  current: boolean;
  points: string[];
  tags: string[];
};

const jobs: Job[] = [
  {
    role: 'Data Analyst',
    company: 'Pratt & Whitney Canada',
    logo: PrattWhitneyLogo,
    location: 'Longueuil, QC',
    dates: 'August 2026 – Present',
    current: true,
    points: [
      "Automated the team's data extraction.",
      'Industrialized existing code so it runs reliably and is easier to maintain.',
      'Automating the generation of many of the workflows the team relies on.',
    ],
    tags: ['Data Extraction', 'Workflow Automation', 'Code Industrialization'],
  },
  {
    role: 'Data Analyst',
    company: 'Union Light & Decor',
    logo: 'https://unionlighting.com/cdn/shop/files/Union_Luminaires_Decor_Logo.png?v=1613740339&width=400',
    location: 'Montreal, QC',
    dates: 'April 2026 – August 2026',
    current: false,
    points: [
      'Built an automated tool that scrapes Quebec government contract listings and flags lighting-related opportunities.',
      'Developed several ASP.NET Core API endpoints, including one that processes designer commissions automatically.',
      'Integrated the Shopify API to sync product and order data for reporting and daily operations.',
      'Extracted, cleansed, and formatted data across SQL Server databases to keep internal datasets consistent.',
    ],
    tags: ['Python', 'Selenium', 'ASP.NET Core', 'React', 'SQL Server', 'Azure', 'Shopify API'],
  },
  {
    role: 'Computer Science Teaching Assistant',
    company: 'Concordia University',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Concordia_University_logo.svg',
    location: 'Montreal, QC',
    dates: 'September 2025 – June 2026',
    current: false,
    points: [
      'Reviewed and graded student code for accuracy, structure, and adherence to course requirements.',
      'Quizzed students on core concepts covered in class to assess comprehension and reinforce learning.',
    ],
    tags: ['Code Review', 'Teaching'],
  },
  {
    role: 'Front-end Developer',
    company: 'Ubisoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Ubisoft_logo.svg',
    location: 'Montreal, QC',
    dates: 'January 2025 – August 2025',
    current: false,
    points: [
      'Built and maintained AMPscript-powered email templates in Salesforce Marketing Cloud.',
      'Designed and coded responsive marketing emails that render consistently across devices and email clients.',
      'Created Content Matrix, a spreadsheet-style internal tool with a React front end and a Node/Express and MongoDB backend.',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'AMPscript', 'HTML/CSS'],
  },
];

function Experience() {
  return (
    <section id="experience" className="exp-section">
      <h1 className="exp-heading">Experience</h1>

      <ol className="exp-timeline">
        {jobs.map((job) => (
          <li
            key={job.company}
            className={job.current ? 'exp-item exp-item-current' : 'exp-item'}
          >
            <div className="exp-card">
              <div className="exp-header">
                <div className="exp-logo-box">
                  <img className="exp-logo" src={job.logo} alt={`${job.company} logo`} />
                </div>
                <div className="exp-heading-text">
                  <div className="exp-top">
                    <h2 className="exp-role">{job.role}</h2>
                    <p className="exp-dates">{job.dates}</p>
                  </div>
                  <p className="exp-company">
                    <strong>{job.company}</strong>, {job.location}
                  </p>
                </div>
              </div>

              <ul className="exp-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <ul className="exp-tags" aria-label="Skills used">
                {job.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Experience;