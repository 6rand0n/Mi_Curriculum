import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import { useTranslation } from '@/hooks/useTranslation'
import { useLanguageStore } from '@/store/useLanguageStore'
import { themes } from "@/themes/themeRegistry"
import { useThemeStore } from "@/store/useThemeStore"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const location = useLocation()
    const { global } = useTranslation()
    const { nav } = global
    const { language, toggleLanguage } = useLanguageStore()
    const { theme, setTheme } = useThemeStore()

    // Cierra el menú móvil al cambiar de ruta
    const [prevPath, setPrevPath] = useState(location.pathname)
    if (prevPath !== location.pathname) {
        setPrevPath(location.pathname)
        setIsOpen(false)
    }

    // Cierra el menú al presionar ESC
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false)
        }
        const handleResize = () => {
            if (window.innerWidth >= 640) setIsOpen(false)
        }
        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-[var(--bg-color)]/85 border-b border-gray-500/20 px-4 sm:px-6 py-3 transition-colors duration-300">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo / Nombre */}
                <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
                    <NavLink 
                        to="/" 
                        onClick={() => setIsOpen(false)}
                        className="hover:text-[var(--accent-color)] transition-colors inline-block py-1"
                    >
                        Brandon <span className="text-[var(--accent-color)]">Davila</span>
                    </NavLink>
                </div>

                {/* Enlaces de navegación para escritorio */}
                <ul className="hidden sm:flex items-center gap-6 md:gap-8 font-medium text-sm md:text-base">
                    <li>
                        <NavLink 
                            to="/" 
                            className={({ isActive }: { isActive: boolean }) => 
                                isActive 
                                    ? "text-[var(--accent-color)] border-b-2 border-[var(--accent-color)] pb-1" 
                                    : "opacity-80 hover:opacity-100 hover:text-[var(--accent-color)] transition-all pb-1"
                            }
                        >
                            {nav.home}
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/portfolio" 
                            className={({ isActive }: { isActive: boolean }) => 
                                isActive 
                                    ? "text-[var(--accent-color)] border-b-2 border-[var(--accent-color)] pb-1" 
                                    : "opacity-80 hover:opacity-100 hover:text-[var(--accent-color)] transition-all pb-1"
                            }
                        >
                            {nav.portfolio}
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/certifications" 
                            className={({ isActive }: { isActive: boolean }) => 
                                isActive 
                                    ? "text-[var(--accent-color)] border-b-2 border-[var(--accent-color)] pb-1" 
                                    : "opacity-80 hover:opacity-100 hover:text-[var(--accent-color)] transition-all pb-1"
                            }
                        >
                            {nav.certifications}
                        </NavLink>
                    </li>
                </ul>

                {/* Controles Desktop: Idioma y Tema */}
                <div className="hidden sm:flex items-center gap-3 md:gap-4 text-sm">
                    <button 
                        onClick={toggleLanguage} 
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-500/30 hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-all active:scale-95"
                        title="Cambiar idioma"
                    >
                        {language === 'es' ? 'EN' : 'ES'}
                    </button>

                    <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value as typeof theme)}
                        className="bg-[var(--card-bg)] text-[var(--text-color)] px-3 py-1.5 rounded-lg border border-gray-500/30 outline-none focus:border-[var(--accent-color)] cursor-pointer transition-all appearance-none"
                    >
                        {themes.map((themeOption) => (
                            <option key={themeOption.id} value={themeOption.id}>
                                {themeOption.icon} {themeOption.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Controles rápidos y Botón Hamburguesa para Móvil */}
                <div className="flex sm:hidden items-center gap-2">
                    <button 
                        onClick={toggleLanguage} 
                        className="px-2.5 py-1 text-xs font-semibold rounded-md border border-gray-500/30 hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-all active:scale-95"
                        aria-label="Cambiar idioma"
                    >
                        {language === 'es' ? 'EN' : 'ES'}
                    </button>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={isOpen}
                        className="p-2 rounded-lg text-[var(--text-color)] hover:text-[var(--accent-color)] hover:bg-[var(--card-bg)] border border-gray-500/20 transition-all focus:outline-none active:scale-95"
                    >
                        {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
                    </button>
                </div>
            </div>

            {/* Menú Móvil Desplegable */}
            {isOpen && (
                <div className="sm:hidden mt-3 pt-3 pb-4 border-t border-gray-500/20 flex flex-col gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                    <ul className="flex flex-col gap-2 font-medium text-base">
                        <li>
                            <NavLink 
                                to="/" 
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }: { isActive: boolean }) => 
                                    `block px-4 py-2.5 rounded-xl transition-all ${
                                        isActive 
                                            ? "bg-[var(--accent-color)]/15 text-[var(--accent-color)] font-semibold border-l-4 border-[var(--accent-color)]" 
                                            : "opacity-85 hover:opacity-100 hover:bg-[var(--card-bg)]"
                                    }`
                                }
                            >
                                {nav.home}
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/portfolio" 
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }: { isActive: boolean }) => 
                                    `block px-4 py-2.5 rounded-xl transition-all ${
                                        isActive 
                                            ? "bg-[var(--accent-color)]/15 text-[var(--accent-color)] font-semibold border-l-4 border-[var(--accent-color)]" 
                                            : "opacity-85 hover:opacity-100 hover:bg-[var(--card-bg)]"
                                    }`
                                }
                            >
                                {nav.portfolio}
                            </NavLink>
                        </li>
                        <li>
                            <NavLink 
                                to="/certifications" 
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }: { isActive: boolean }) => 
                                    `block px-4 py-2.5 rounded-xl transition-all ${
                                        isActive 
                                            ? "bg-[var(--accent-color)]/15 text-[var(--accent-color)] font-semibold border-l-4 border-[var(--accent-color)]" 
                                            : "opacity-85 hover:opacity-100 hover:bg-[var(--card-bg)]"
                                    }`
                                }
                            >
                                {nav.certifications}
                            </NavLink>
                        </li>
                    </ul>

                    {/* Selector de Tema en Móvil */}
                    <div className="pt-2 border-t border-gray-500/15 flex items-center justify-between px-2">
                        <span className="text-xs opacity-75 uppercase tracking-wider font-semibold">Tema</span>
                        <div className="flex gap-2">
                            {themes.map((themeOption) => (
                                <button
                                    key={themeOption.id}
                                    onClick={() => setTheme(themeOption.id)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all ${
                                        theme === themeOption.id
                                            ? "border-[var(--accent-color)] bg-[var(--accent-color)]/20 text-[var(--text-color)] shadow-sm"
                                            : "border-gray-500/30 bg-[var(--card-bg)] text-[var(--text-color)]/80 hover:border-gray-400"
                                    }`}
                                >
                                    <span>{themeOption.icon}</span>
                                    <span>{themeOption.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar