import { motion } from 'framer-motion'
import { FaMotorcycle, FaGamepad } from 'react-icons/fa'
import { FiCode } from 'react-icons/fi'
import SectionIconDecor from './SectionIconDecor'
import TechTag from './TechTag'

const KEY_SKILLS = ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB']

function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-screen flex-col items-center justify-center gap-4 overflow-hidden px-6 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[110px]"
      />

      <SectionIconDecor icon={FaMotorcycle} position="mid-left" rotate={-12} size="14rem" />
      <SectionIconDecor icon={FaGamepad} position="mid-right" rotate={10} size="14rem" />
      <SectionIconDecor icon={FiCode} position="bottom-left" rotate={-8} size="14rem" />

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative font-display text-4xl font-bold md:text-6xl"
      >
        Loïc Le Faucheur
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative max-w-xl text-lg text-text-muted"
      >
        Développeur Web Junior, passionné de code, de gaming et de
        moto.
      </motion.p>
      <motion.ul
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        aria-label="Compétences principales"
        className="relative flex max-w-2xl flex-wrap justify-center gap-2"
      >
        {KEY_SKILLS.map((skill) => (
          <TechTag key={skill}>{skill}</TechTag>
        ))}
      </motion.ul>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative flex gap-4"
      >
        <motion.a
          href="#projets"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-lg bg-primary px-6 py-3 font-semibold text-bg"
        >
          Voir mes projets
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-lg border border-primary px-6 py-3 text-primary"
        >
          Me contacter
        </motion.a>
      </motion.div>
    </section>
  )
}

export default Hero
