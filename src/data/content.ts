// All the text on the site that you are likely to update lives in this file.
import pratt from '../assets/logos/pratt-whitney.webp'
import union from '../assets/logos/union.png'
import concordia from '../assets/logos/concordia.png'
import ubisoft from '../assets/logos/ubisoft.svg'
import type { Industry } from './industries'

// The contact form is delivered by https://web3forms.com. The key is read from
// .env.local on your computer and from Render's settings online.
export const contactKey: string = import.meta.env.VITE_WEB3FORMS_KEY ?? ''
export const links = {
  linkedin: 'https://www.linkedin.com/in/louayhelou/',
  github: 'https://github.com/LH52',
}

export const roles = [
  'Software Developer',
  'Data Analyst',
  'Full-Stack Developer',
  'Mobile Developer',
  'Game Developer',
]

export type Job = {
  role: string
  company: string
  logo: string
  location: string
  dates: string
  current: boolean
  industry: Industry
  branch: string
  points: string[]
  tags: string[]
}

// Newest first.
export const jobs: Job[] = [
  {
    role: 'Data Analyst',
    company: 'Pratt & Whitney Canada',
    industry: 'aerospace',
    branch: 'aerospace/pratt-whitney',
    logo: pratt,
    location: 'Longueuil, QC',
    dates: 'August 2026 – Present',
    current: true,
    points: [
      "Automated the team's data extraction.",
      'Industrialized existing code so it runs reliably and is easier to maintain.',
      'Automating the generation of many of the workflows the team relies on.',
    ],
    tags: ['Data extraction', 'Workflow automation', 'Code industrialization'],
  },
  {
    role: 'Data Analyst',
    company: 'Union Light & Decor',
    industry: 'lighting',
    branch: 'lighting/union',
    logo: union,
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
    industry: 'education',
    branch: 'education/concordia',
    logo: concordia,
    location: 'Montreal, QC',
    dates: 'September 2025 – June 2026',
    current: false,
    points: [
      'Reviewed and graded student code for accuracy, structure, and adherence to course requirements.',
      'Quizzed students on core concepts covered in class to assess comprehension and reinforce learning.',
    ],
    tags: ['Code review', 'Teaching'],
  },
  {
    role: 'Front-end Developer',
    company: 'Ubisoft',
    industry: 'games',
    branch: 'games/ubisoft',
    logo: ubisoft,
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
]

export const education = [
  {
    title: 'Master of Applied Computer Science',
    place: 'Concordia University, Montreal',
    dates: 'Starting January 2027',
  },
  {
    title: 'Bachelor of Computer Science, Co-op',
    place: 'Concordia University, Montreal',
    dates: '2023 – 2026',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    place: 'Amazon Web Services',
    dates: 'Certification',
  },
]

export const beyondClass = [
  {
    title: 'HackConcordia',
    text: "Director of Technology, working on the organization's websites.",
  },
  {
    title: 'Hackathons',
    text: 'Third place at Code Blooded 2025. Also ConuHacks 8 and 10, Unity Game Jam and CyberSci.',
  },
  {
    title: 'Security research',
    text: 'Researched automated exploit discovery in Python packages with Dr. Amr Youssef, fall 2025.',
  },
]
