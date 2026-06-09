import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import RootLayout from '../app/layout'

vi.mock('next/font/google', () => ({
  Geist: vi.fn(() => ({
    variable: '--font-geist-sans',
  })),
  Geist_Mono: vi.fn(() => ({
    variable: '--font-geist-mono',
  })),
}))

describe('RootLayout', () => {
  it('renders children correctly', () => {
    render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  it('renders with correct body classes', () => {
    render(
      <RootLayout>
        <div>Test</div>
      </RootLayout>
    )
    
    const body = document.querySelector('body')
    expect(body).toBeInTheDocument()
    expect(body!.className).toContain('antialiased')
  })
})
