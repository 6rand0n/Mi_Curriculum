import { useState, useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { FiArrowUp } from 'react-icons/fi'

export const ScrollToTop = () => {
    const { pathname } = useLocation()
    const [isVisible, setIsVisible] = useState(false)

    useLayoutEffect(() => {
        // Desactiva la memoria de scroll del navegador
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual'
        }

        // Resetea el scroll
        window.scrollTo(0, 0)
        document.documentElement.scrollTop = 0
        document.body.scrollTop = 0
    }, [pathname])

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true)
            } else {
                setIsVisible(false)
            }
        }

        window.addEventListener('scroll', toggleVisibility, { passive: true })
        return () => window.removeEventListener('scroll', toggleVisibility)
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    if (!isVisible) return null

    return (
        <button
            onClick={scrollToTop}
            aria-label="Volver arriba"
            className="fixed bottom-5 right-5 z-40 p-3 sm:p-3.5 rounded-full bg-[var(--card-bg)]/90 text-[var(--accent-color)] border border-[var(--accent-color)]/40 shadow-xl backdrop-blur-md hover:bg-[var(--accent-color)] hover:text-[var(--bg-color)] active:scale-90 transition-all duration-300 flex items-center justify-center min-w-[44px] min-h-[44px] focus:outline-none"
        >
            <FiArrowUp className="text-xl sm:text-2xl" />
        </button>
    )
}

