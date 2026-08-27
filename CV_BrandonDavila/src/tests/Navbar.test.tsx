import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from '@/components/Navbar'

describe('Navbar', () => {
    it('renders name', () => {
        render(
            <BrowserRouter>
                <Navbar />
            </BrowserRouter>
        )

        expect(
            screen.getByRole('link', { name: /brandon davila/i })
        ).toBeInTheDocument()
    })
})
