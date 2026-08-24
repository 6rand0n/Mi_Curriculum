import { NavLink } from 'react-router-dom'
import { useTranslation } from '@/hooks/useTranslation'
import { useLanguageStore } from '@/store/useLanguageStore'
import { themes } from "@/themes/themeRegistry"
import { useThemeStore } from "@/store/useThemeStore"

const Navbar = () => {
    const { global } = useTranslation()
    const { nav } = global
    const { language, toggleLanguage } = useLanguageStore()
    const { theme, setTheme } = useThemeStore();

    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-[var(--bg-color)]/80 border-b border-gray-500/20 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-300">
            
            {/* Nombre */}
            <div className="text-xl md:text-2xl font-extrabold tracking-tight">
                <NavLink to="/" className="hover:text-[var(--accent-color)] transition-colors">
                    Brandon <span className="text-[var(--accent-color)]">Davila</span>
                </NavLink>
            </div>
        
            {/* Enlaces de navegación */}
            <ul className="flex items-center gap-6 font-medium text-sm md:text-base">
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

            {/* Controles: Idioma y Tema */}
            <div className="flex items-center gap-4 text-sm">
                <button 
                    onClick={toggleLanguage} 
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-500/30 hover:border-[var(--accent-color)] hover:text-[var(--accent-color)] transition-all"
                >
                    {language === 'es' ? '🇺🇸 EN' : '🇪🇸 ES'}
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
        </nav>
    )
}

export default Navbar