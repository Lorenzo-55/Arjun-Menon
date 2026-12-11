import Header from './components/layout/Header.tsx'
import Hero from './sections/Hero.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="site-main" id="main-content">
        <Hero />
      </main>
    </>
  )
}
