import Navbar from '@/components/portfolio/Navbar'
import Hero from '@/components/portfolio/Hero'
import About from '@/components/portfolio/About'
import Skills from '@/components/portfolio/Skills'
import Projects from '@/components/portfolio/Projects'
import BackendArchitecture from '@/components/portfolio/BackendArchitecture'
import ProblemSolving from '@/components/portfolio/ProblemSolving'
import CSFundamentals from '@/components/portfolio/CSFundamentals'
import Philosophy from '@/components/portfolio/Philosophy'
import Journey from '@/components/portfolio/Journey'
import CodingActivity from '@/components/portfolio/CodingActivity'
import Contact from '@/components/portfolio/Contact'
import Footer from '@/components/portfolio/Footer'

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#080C14] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <BackendArchitecture />
      <ProblemSolving />
      <CSFundamentals />
      <Philosophy />
      <Journey />
      <CodingActivity />
      <Contact />
      <Footer />
    </main>
  )
}
