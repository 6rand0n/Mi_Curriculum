import { NavLink } from 'react-router-dom'
import { useTranslation } from '@/hooks/useTranslation'
import { useLanguageStore } from '@/store/useLanguageStore'
import { themes } from "@/themes/themeRegistry";
import { useThemeStore } from "@/store/useThemeStore";

const Navbar = () => {
    const { global } = useTranslation()
    const { nav } = global

    const { language, toggleLanguage } = useLanguageStore()
    const { theme, setTheme } = useThemeStore();

    return (
        <nav className="navbar">
            <div className="navbar-name">
                <NavLink to="/">
                    <strong>Brandon Davila</strong>
                </NavLink>
            </div>
        
            <ul className="navbar-links">
                <li>
                    <NavLink 
                        to="/" 
                        className={({ isActive }: { isActive: boolean }) => (isActive ? 'active-link' : 'link')}
                    >
                        {nav.home}
                    </NavLink>
                </li>
                <li>
                    <NavLink 
                        to="/portfolio" 
                        className={({ isActive }: { isActive: boolean }) => (isActive ? 'active-link' : 'link')}
                    >
                        {nav.portfolio}
                    </  NavLink>
                </li>
                <li>
                    <NavLink 
                        to="/certifications" 
                        className={({ isActive }: { isActive: boolean }) => (isActive ? 'active-link' : 'link')}
                    >
                        {nav.certifications}
                    </NavLink>
                </li>
            </ul>
            <button onClick={toggleLanguage} style={{ cursor: 'pointer' }}>
                {language === 'es' ? '🇺🇸 English' : '🇪🇸 Español'}
            </button>

            <select
            	value={theme}
            	onChange={(e) =>
            		setTheme(
            			e.target.value as
            			typeof theme
            		)
            	}
            >
            	{
            		themes.map((themeOption) => (
            			<option
            				key={themeOption.id}
            				value={themeOption.id}
            			>
            				{themeOption.icon}
            				{" "}
            				{themeOption.name}
            			</option>
            		))
            	}
            </select>
        </nav>
    )
}

export default Navbar