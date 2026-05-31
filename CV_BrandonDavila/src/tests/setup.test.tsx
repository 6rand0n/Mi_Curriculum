import { describe, it, expect } from 'vitest' 
import '@testing-library/jest-dom'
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
            screen.getByText('Brandon Davila')
        ).toBeInTheDocument()
    })
})