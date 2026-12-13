import Header from './components/layout/Header.tsx'
import Statistics from './components/Statistics.tsx'
import { careerStatistics } from './data/career-statistics.ts'
import About from './sections/About.tsx'
import Hero from './sections/Hero.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="site-main" id="main-content">
        <Hero />
        <About />
        <Statistics label="Career statistics" items={careerStatistics} />
      </main>
    </>
  )
}
