import Header from './components/layout/Header.tsx'
import Statistics from './components/Statistics.tsx'
import { careerStatistics } from './data/career-statistics.ts'
import About from './sections/About.tsx'
import CareerTimeline from './sections/CareerTimeline.tsx'
import Collaborations from './sections/Collaborations.tsx'
import Hero from './sections/Hero.tsx'
import SelectedWork from './sections/SelectedWork.tsx'
import SoftwareAndEquipment from './sections/SoftwareAndEquipment.tsx'
import TechnicalExpertise from './sections/TechnicalExpertise.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="site-main" id="main-content">
        <Hero />
        <About />
        <Statistics label="Career statistics" items={careerStatistics} />
        <SelectedWork />
        <CareerTimeline />
        <Collaborations />
        <TechnicalExpertise />
        <SoftwareAndEquipment />
      </main>
    </>
  )
}
