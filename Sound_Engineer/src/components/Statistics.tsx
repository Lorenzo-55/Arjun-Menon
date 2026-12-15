import Container from './layout/Container.tsx'
import '../styles/statistics.css'

interface Statistic {
  value: string
  label: string
}

interface StatisticsProps {
  label: string
  items: readonly Statistic[]
}

export default function Statistics({ label, items }: StatisticsProps) {
  return (
    <Container>
      <ul className="statistics" role="list" aria-label={label}>
        {items.map((item) => (
          <li key={item.label}>
            <span className="statistics__value">{item.value}</span>
            <span className="statistics__label">{item.label}</span>
          </li>
        ))}
      </ul>
    </Container>
  )
}
