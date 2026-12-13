import Header from './components/layout/Header.tsx'
import About from './sections/About.tsx'
import Hero from './sections/Hero.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="site-main" id="main-content">
        <Hero />
        <About />
      </main>
    </>
  )
}
