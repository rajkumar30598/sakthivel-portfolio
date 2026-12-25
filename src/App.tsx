import About from './components/About'
import Contact from './components/Contact'
import CursorRing from './components/CursorRing'
import Experience from './components/Experience'
import Header from './components/Header'
import Hero from './components/Hero'
import Process from './components/Process'
import Projects from './components/Projects'
import Questions from './components/Questions'
import Services from './components/Services'

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Process />
        <Projects />
        <Experience />
        <About />
        <Questions />
        <Contact />
      </main>
      <footer>
        <div className="w row"><span>© 2026 Sakthivel Vellaidurai</span><span>Trichy, Tamil Nadu</span></div>
      </footer>
      <CursorRing />
    </>
  )
}
