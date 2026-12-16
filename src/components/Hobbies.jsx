import FadeInSection from './FadeInSection'
import SectionHeading from './SectionHeading'
import SectionGlow from './SectionGlow'
import SectionIconDecor from './SectionIconDecor'
import logoBrokenSunshine from '../assets/broken-sunshine-logo.webp'
import TechTag from './TechTag'
import { FaGamepad } from 'react-icons/fa'

function Hobbies() {
  return (
    <FadeInSection
      id="hobbies"
      className="mx-auto max-w-3xl px-6"
      glow={<SectionGlow color="accent" position="left" />}
    >
      <SectionIconDecor icon={FaGamepad} position="bottom-right" rotate={-10} />
      <SectionHeading number="+" title="Hobbies tech" />

      <div className="rounded-lg border border-dashed border-white/20 bg-bg-elevated/50 p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold">
            Broken Sunshine, conception d'un RPG
          </h3>
          <span className="shrink-0 rounded-full border border-highlight/40 bg-highlight/10 px-2.5 py-0.5 text-xs font-semibold text-highlight">
            En pause
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start">
          <figure className="shrink-0">
            <img
              src={logoBrokenSunshine}
              alt="Logo de Broken Sunshine : un soleil fissuré au centre d'un cadre de métal sombre, en pixel art"
              width="640"
              height="640"
              loading="lazy"
              className="h-28 w-28 rounded-lg border border-white/10"
            />
            <figcaption className="mt-1 text-xs text-text-muted">
              Logo créé avec Gemini
            </figcaption>
          </figure>
          <p className="text-sm text-text-muted">
            Avec deux amis, je travaille par intermittence sur Broken Sunshine,
            un RPG au tour par tour pensé pour Unity. Nous avons construit à trois
            l'équilibrage : les courbes de progression des personnages, validées
            mathématiquement pour que les écarts entre eux restent cohérents,
            plutôt que réglées à l'instinct. De mon côté, j'ai défini l'apparence
            des personnages, et nous avons construit ensemble le début de
            l'histoire et validé la map. La suite pour moi : la mise en place des
            mouvements d'attaque.
          </p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2">
          {['Game Design', 'Équilibrage', 'Personnages', 'Narration', 'Unity (à venir)'].map(
            (tag) => (
              <TechTag key={tag}>{tag}</TechTag>
            ),
          )}
        </ul>
      </div>
    </FadeInSection>
  )
}

export default Hobbies
