import { render, screen } from '@testing-library/react'
import { Avatar } from '@/components/ui/avatar'

describe('Avatar', () => {
  it('renders image when src is provided', () => {
    render(<Avatar src="https://example.com/photo.jpg" name="John Doe" />)
    const img = screen.getByRole('img')
    expect(img).toHaveAttribute('src', 'https://example.com/photo.jpg')
    expect(img).toHaveAttribute('alt', 'John Doe')
  })

  it('renders initials when no src', () => {
    render(<Avatar name="John Doe" />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('renders single initial for single name', () => {
    render(<Avatar name="Alice" />)
    expect(screen.getByText('A')).toBeInTheDocument()
  })

  it('limits initials to 2 characters', () => {
    render(<Avatar name="John Middle Doe" />)
    expect(screen.getByText('JM')).toBeInTheDocument()
  })

  it('uppercases initials', () => {
    render(<Avatar name="john doe" />)
    expect(screen.getByText('JD')).toBeInTheDocument()
  })

  it('applies sm size classes', () => {
    render(<Avatar name="John" size="sm" />)
    const el = screen.getByText('J')
    expect(el.className).toContain('h-8')
  })

  it('applies md size classes by default', () => {
    render(<Avatar name="John" />)
    const el = screen.getByText('J')
    expect(el.className).toContain('h-10')
  })

  it('applies lg size classes', () => {
    render(<Avatar name="John" size="lg" />)
    const el = screen.getByText('J')
    expect(el.className).toContain('h-14')
  })

  it('merges custom className for initials', () => {
    render(<Avatar name="John" className="extra" />)
    const el = screen.getByText('J')
    expect(el.className).toContain('extra')
  })

  it('merges custom className for image', () => {
    render(<Avatar src="/photo.jpg" name="John" className="extra" />)
    const img = screen.getByRole('img')
    expect(img.className).toContain('extra')
  })
})
