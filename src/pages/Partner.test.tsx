import { beforeAll, expect, test, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { PARTNERSHIPS_EMAIL } from '@/data/site'
import Partner from './Partner'

beforeAll(() => {
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: vi.fn().mockReturnValue({ matches: true }),
    })
})

const renderPartner = () =>
    render(
        <MemoryRouter initialEntries={['/partner-with-us']}>
            <Partner />
        </MemoryRouter>,
    )

test('renders the partner pitch, partnerships email, and sponsor logos on white', () => {
    renderPartner()

    expect(
        screen.getByRole('heading', { level: 1, name: 'Partner with us' }),
    ).toBeInTheDocument()

    const mailtoLinks = screen.getAllByRole('link', {
        name: /Email partnerships/i,
    })
    expect(mailtoLinks.length).toBeGreaterThanOrEqual(2)
    for (const link of mailtoLinks) {
        expect(link).toHaveAttribute('href', `mailto:${PARTNERSHIPS_EMAIL}`)
    }

    const sponsorsSection = screen.getByRole('region', {
        name: 'Past sponsors and partners',
    })
    expect(sponsorsSection).toHaveClass('bg-white')
    expect(within(sponsorsSection).getAllByRole('img').length).toBeGreaterThan(
        0,
    )
})

test('opens sponsorship FAQ items independently', async () => {
    const user = userEvent.setup()
    renderPartner()

    const tiersButton = screen.getByRole('button', {
        name: 'What are the sponsorship tiers?',
    })
    await user.click(tiersButton)

    expect(screen.getByText(/\$5,000/)).toBeVisible()
    expect(screen.getByText(/\$15,000/)).toBeVisible()
})
