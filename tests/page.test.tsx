import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

describe('Home Page', () => {
  it('renders the page heading', () => {
    render(<Page />)
    
    const heading = screen.getByText(/To get started, edit the page.tsx file/i)
    expect(heading).toBeInTheDocument()
  })

  it('renders the Deploy Now button', () => {
    render(<Page />)
    
    const deployButton = screen.getByText(/Deploy Now/i)
    expect(deployButton).toBeInTheDocument()
    expect(deployButton).toHaveAttribute('href', expect.stringContaining('vercel.com'))
  })

  it('renders the Documentation button', () => {
    render(<Page />)
    
    const docButton = screen.getByText(/Documentation/i)
    expect(docButton).toBeInTheDocument()
    expect(docButton).toHaveAttribute('href', expect.stringContaining('nextjs.org'))
  })
})
