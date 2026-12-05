import FadeInSection from './FadeInSection'
import SectionHeading from './SectionHeading'
import SectionGlow from './SectionGlow'
import SectionIconDecor from './SectionIconDecor'
import { FaMotorcycle } from 'react-icons/fa'

const PITCH = [
  {
    label: 'Qui je suis',
    text: "Loïc Le Faucheur, développeur web junior. Solide en front-end, encore en train de construire mes bases back-end. Je code, je joue, je roule, pas forcément dans cet ordre.",
  },
  {
    label: 'Mon parcours',
    text: "J'ai passé plusieurs années en usine, dans des secteurs différents. Pour des raisons personnelles, j'ai dû repenser mon avenir professionnel. L'informatique et le jeu vidéo, ça m'a toujours passionné, donc je me suis lancé dans une formation de développeur web pour en faire mon métier.",
  },
  {
    label: 'Ma stack',
    text: "React et Vite en front, la plupart du temps. Côté back, je débute avec Node.js, Express et MongoDB : j'ai sécurisé une API (JWT, hash des mots de passe, images optimisées) sur Mon Vieux Grimoire. Kasa reste mon projet React le plus abouti : composants réutilisables, hooks personnalisés, couche service découplée.",
  },
  {
    label: 'Ce qui me représente le mieux',
    text: "Le Comptoir de la Moto, mon projet de stage. Un site d'annonces dédié à la moto, pas un clone de plus, un vrai sujet qui me parle. J'ai construit le design system et toute l'arborescence de A à Z.",
  },
  {
    label: 'Ma façon de travailler',
    text: "Je travaille aussi bien en équipe qu'en autonomie : entraide avec les autres stagiaires du GRETA sur les projets OpenClassrooms, et conception à trois du jeu de rôle Broken Sunshine (personnages, début de l'histoire, validation de la map), actuellement en pause. Une constante se retrouve dans mes projets personnels : je rethème toujours plutôt que de copier un exemple à l'identique, un démineur devient un antivirus, un Leboncoin devient dédié à la moto.",
  },
  {
    label: 'Ce que je vise',
    text: "Une alternance pour passer au niveau supérieur côté back-end : API, bases de données, sécurité. Mes bases front sont là, je veux les compléter au contact d'une équipe, de préférence dans le jeu vidéo ou la cybersécurité.",
  },
]

function About() {
  return (
    <FadeInSection
      id="apropos"
      className="mx-auto max-w-3xl px-6"
      glow={<SectionGlow color="primary" position="left" />}
    >
      <SectionIconDecor icon={FaMotorcycle} position="mid-left" rotate={-15} />
      <SectionHeading number="03" title="À propos" />

      <div className="flex flex-col gap-8">
        {PITCH.map((part) => (
          <div key={part.label}>
            <p className="font-mono text-xs tracking-wider text-primary-strong uppercase">
              {part.label}
            </p>
            <p className="mt-2 text-text-muted">{part.text}</p>
          </div>
        ))}
      </div>
    </FadeInSection>
  )
}

export default About
