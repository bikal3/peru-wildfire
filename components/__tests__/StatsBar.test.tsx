import { render, screen } from '@testing-library/react'
import StatsBar from '../StatsBar'

describe('StatsBar', () => {
  it('renders all four stat values', () => {
    render(<StatsBar />)
    expect(screen.getByText('32,364')).toBeInTheDocument()
    expect(screen.getByText('98.6%')).toBeInTheDocument()
    expect(screen.getByText('77%')).toBeInTheDocument()
    expect(screen.getByText('2024')).toBeInTheDocument()
  })

  it('renders stat labels', () => {
    render(<StatsBar />)
    expect(screen.getByText(/Forest fire detections/i)).toBeInTheDocument()
    expect(screen.getByText(/Outside protected areas/i)).toBeInTheDocument()
  })
})
