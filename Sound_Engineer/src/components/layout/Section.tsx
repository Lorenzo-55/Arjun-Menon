import type { ReactNode } from 'react'
import Container from './Container.tsx'

interface SectionProps {
  id?: string
  labelledBy: string
  children: ReactNode
}

export default function Section({ id, labelledBy, children }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={labelledBy}>
      <Container>{children}</Container>
    </section>
  )
}
