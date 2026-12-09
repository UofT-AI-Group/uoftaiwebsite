import { beforeAll, expect, test, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { PARTNERSHIPS_EMAIL } from '@/data/site'
import Partner from './Partner'

beforeAll(() => {
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: vi.fn().mockReturnValue({ matches: true }),
    })
})

test('sends every partnerships call to action to the partnerships inbox', () => {
    render(
        <MemoryRouter>
            <Partner />
        </MemoryRouter>,
    )

    const links = screen.getAllByRole('link', { name: /Email partnerships/i })
    expect(links).toHaveLength(2)
    for (const link of links) {
        expect(link).toHaveAttribute('href', `mailto:${PARTNERSHIPS_EMAIL}`)
    }
})
