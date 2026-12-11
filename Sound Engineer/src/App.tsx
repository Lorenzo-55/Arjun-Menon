import Header from './components/layout/Header.tsx'
import Section from './components/layout/Section.tsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="site-main" id="main-content">
        <Section labelledBy="site-title">
          <h1 id="site-title">Arjun Menon</h1>
        </Section>
      </main>
    </>
  )
}
