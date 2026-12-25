import Cards from './Cards';
import './CardHolder.css'

const ICONS = 'https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons';

const skills = [
  // Languages
  { language: 'Java', image: `${ICONS}/java/java-original.svg` },
  { language: 'JavaScript', image: `${ICONS}/javascript/javascript-original.svg` },
  { language: 'TypeScript', image: `${ICONS}/typescript/typescript-original.svg` },
  { language: 'Python', image: `${ICONS}/python/python-original.svg` },
  { language: 'C#', image: `${ICONS}/csharp/csharp-original.svg` },
  { language: 'C', image: `${ICONS}/c/c-original.svg` },
  { language: 'HTML', image: `${ICONS}/html5/html5-original.svg` },
  { language: 'CSS', image: `${ICONS}/css3/css3-original.svg` },

  // Frameworks and backend
  { language: 'React', image: `${ICONS}/react/react-original.svg` },
  { language: 'React Native', image: `${ICONS}/react/react-original.svg` },
  { language: 'Node.js', image: `${ICONS}/nodejs/nodejs-original.svg` },
  { language: 'Express.js', image: `${ICONS}/express/express-original.svg` },
  { language: '.NET', image: `${ICONS}/dotnetcore/dotnetcore-original.svg` },
  { language: 'ASP.NET', image: `${ICONS}/dot-net/dot-net-original.svg` },

  // Databases and cloud
  { language: 'SQL Server', image: `${ICONS}/microsoftsqlserver/microsoftsqlserver-original.svg` },
  { language: 'MongoDB', image: `${ICONS}/mongodb/mongodb-original.svg` },
  { language: 'Firebase', image: `${ICONS}/firebase/firebase-original.svg` },
  { language: 'AWS', image: `${ICONS}/amazonwebservices/amazonwebservices-original.svg` },
  { language: 'Azure', image: `${ICONS}/azure/azure-original.svg` },

  // Tools
  { language: 'Linux', image: `${ICONS}/linux/linux-original.svg` },
  { language: 'Unity', image: `${ICONS}/unity/unity-original.svg` },
];

function CardHolder() {
  return (
    <div className="cardholder-container">
      <div className="section-title">
        <h1>Skills</h1>
      </div>

      <div className="card-holder">
        {skills.map((skill) => (
          <Cards key={skill.language} language={skill.language} image={skill.image} />
        ))}
      </div>
    </div>
  );
}

export default CardHolder;