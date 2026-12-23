import { Contact } from './components/Contact'
import { FeaturedGame } from './components/FeaturedGame'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LogoIntro } from './components/LogoIntro'
import { Nav } from './components/Nav'
import { Philosophy } from './components/Philosophy'
import { Studio } from './components/Studio'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <LogoIntro />
      <Nav />
      <main>
        <Hero />
        <FeaturedGame />
        <Studio />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
