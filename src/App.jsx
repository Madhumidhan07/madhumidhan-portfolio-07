import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import PhaseThree from './sections/PhaseThree'
import Projects from './sections/Projects'
import PhaseFive from './sections/PhaseFive'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'
import './styles/portfolio.css'
import './styles/phase-three.css'
import './styles/contact.css'
import './styles/phase-five.css'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="portfolio-app">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <PhaseThree />
        <Projects />
        <PhaseFive />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
