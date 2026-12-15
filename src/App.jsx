import { Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[60] rounded-lg bg-primary px-4 py-2 font-semibold text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <Nav />
      <main id="contenu">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-text-muted">
        <p>© 2026 Loïc Le Faucheur · Développeur Web Junior</p>
      </footer>
    </>
  )
}

export default App
