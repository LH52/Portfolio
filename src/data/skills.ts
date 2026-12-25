const files = import.meta.glob<string>('../assets/skills/*.svg', {
  eager: true,
  import: 'default',
  query: '?url',
})
const icon = (name: string) => files[`../assets/skills/${name}.svg`]

export const groups = ['Languages', 'Frameworks', 'Data and cloud', 'Tools'] as const
export type Group = (typeof groups)[number]

export type Skill = { name: string; icon: string; group: Group; used: string }

// "used" is the sentence people see when they pick a skill.
export const skills: Skill[] = [
  { name: 'Java', icon: icon('java'), group: 'Languages', used: 'Object-oriented programming at Concordia.' },
  { name: 'JavaScript', icon: icon('javascript'), group: 'Languages', used: 'Content Matrix at Ubisoft, front end and back end.' },
  { name: 'TypeScript', icon: icon('typescript'), group: 'Languages', used: 'This website, including the demos above.' },
  { name: 'Python', icon: icon('python'), group: 'Languages', used: 'The tender scanner and automation tools at Union, and security research at Concordia.' },
  { name: 'C#', icon: icon('csharp'), group: 'Languages', used: 'API endpoints and automation tools at Union.' },
  { name: 'C', icon: icon('c'), group: 'Languages', used: 'My way into lower-level programming and embedded systems.' },
  { name: 'HTML', icon: icon('html5'), group: 'Languages', used: 'Responsive marketing emails at Ubisoft, and everything on the web since.' },
  { name: 'CSS', icon: icon('css3'), group: 'Languages', used: 'Responsive marketing emails at Ubisoft, and the layout of this site.' },
  { name: 'React', icon: icon('react'), group: 'Frameworks', used: 'Content Matrix at Ubisoft, internal tools at Union, and this website.' },
  { name: 'React Native', icon: icon('react'), group: 'Frameworks', used: 'BarberHub, a booking app for clients, barbers and shops.' },
  { name: 'Node.js', icon: icon('nodejs'), group: 'Frameworks', used: 'The Content Matrix back end at Ubisoft.' },
  { name: 'Express.js', icon: icon('express'), group: 'Frameworks', used: 'The Content Matrix API at Ubisoft.' },
  { name: '.NET', icon: icon('dotnetcore'), group: 'Frameworks', used: 'Automation tools at Union.' },
  { name: 'ASP.NET', icon: icon('dot-net'), group: 'Frameworks', used: 'API endpoints at Union, including automatic commission processing.' },
  { name: 'Three.js', icon: icon('threejs'), group: 'Frameworks', used: 'The five 3D scenes at the top of this page.' },
  { name: 'SQL Server', icon: icon('microsoftsqlserver'), group: 'Data and cloud', used: 'Extracting, cleaning and syncing company data at Union.' },
  { name: 'MongoDB', icon: icon('mongodb'), group: 'Data and cloud', used: 'Storing Content Matrix data at Ubisoft.' },
  { name: 'Firebase', icon: icon('firebase'), group: 'Data and cloud', used: 'Sign-in and real-time bookings in BarberHub.' },
  { name: 'AWS', icon: icon('aws'), group: 'Data and cloud', used: 'AWS Certified Cloud Practitioner.' },
  { name: 'Azure', icon: icon('azure'), group: 'Data and cloud', used: 'Supporting data pipelines at Union.' },
  { name: 'Linux', icon: icon('linux'), group: 'Tools', used: 'Ubuntu, DietPi and Kali, mostly on my home lab.' },
  { name: 'Unity', icon: icon('unity'), group: 'Tools', used: 'Building games, including at a Unity game jam.' },
]
