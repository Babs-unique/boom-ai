import Nav from './components/Nav.tsx'
import Hero from './components/hero.tsx'
import TrustedBy from './components/TrustedBy.tsx'
import Workflow from './components/Workflow.tsx'
import AdvisorControl from './components/AdvisorControl.tsx'
import FeatureGrid from './components/FeatureGrid.tsx'
import Metrics from './components/Metrics.tsx'
import Testimonials from './components/Testimonials.tsx'
import FAQ from './components/FAQ.tsx'
import FinalCTA from './components/finalCTA.tsx'
import Footer from './components/Footer.tsx'

export default function App() {
  return (
    <div className="bg-[#080808] min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <TrustedBy />
        <Workflow />
        <AdvisorControl />
        <FeatureGrid />
        <Metrics />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
