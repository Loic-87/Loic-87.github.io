import FadeInSection from './FadeInSection'
import SectionHeading from './SectionHeading'
import SectionGlow from './SectionGlow'
import SectionIconDecor from './SectionIconDecor'
import TechTag from './TechTag'
import { FiCode } from 'react-icons/fi'

const HARD_SKILLS = {
  'Front-end': ['React', 'JavaScript (ES6+)', 'HTML5 sémantique', 'CSS3 / Sass', 'Tailwind CSS', 'Vite'],
  'Back-end': ['Node.js', 'Express', 'MongoDB', 'API REST', 'JWT'],
  Outils: ['Git / GitHub', 'VS Code', 'Docker', 'Figma', 'Lighthouse / WAVE'],
}

const SOFT_SKILLS = [
  {
    title: 'Créativité',
    text: 'Je ne reproduis jamais un exemple à l’identique : je lui donne une identité propre.',
  },
  {
    title: 'Curiosité',
    text: "Chaque projet est l'occasion d'aller un cran plus loin : une API à sécuriser, une logique de jeu découplée de l'UI, une architecture à repenser. J'apprends mieux en construisant et en testant qu'en lisant toute la doc avant de commencer.",
  },
  {
    title: 'Autonomie',
    text: 'Je mène mes projets personnels de bout en bout : conception, développement et mise en ligne.',
  },
]

function Skills() {
  return (
    <FadeInSection
      id="competences"
      className="mx-auto max-w-3xl px-6"
      glow={<SectionGlow color="accent" position="right" />}
    >
      <SectionIconDecor icon={FiCode} position="top-right" rotate={12} />
      <SectionHeading number="01" title="Compétences" />

      {/* Stack technique */}
      <div className="flex flex-col gap-8">
        {Object.entries(HARD_SKILLS).map(([category, skills]) => (
          <div key={category}>
            <p className="font-mono text-xs tracking-wider text-primary uppercase">
              {category}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <TechTag key={skill}>{skill}</TechTag>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Soft skills */}
      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {SOFT_SKILLS.map((soft) => (
          <div
            key={soft.title}
            className="border-l-2 border-primary/40 pl-4"
          >
            <p className="font-display font-semibold text-primary-strong">
              {soft.title}
            </p>
            <p className="mt-2 text-sm text-text-muted">{soft.text}</p>
          </div>
        ))}
      </div>
    </FadeInSection>
  )
}

export default Skills
