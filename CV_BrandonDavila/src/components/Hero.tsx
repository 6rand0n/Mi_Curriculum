import { useTranslation } from '@/hooks/useTranslation'
import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi'
import { TbFileCv } from 'react-icons/tb'
import perfilImg from '@/assets/perfil.jpg'

const Hero = () => {
    const { hero } = useTranslation()

    return (
        <header className="snap-center min-h-[calc(100vh-4.5rem)] md:min-h-screen flex items-center justify-center px-4 py-8 sm:py-12 md:py-16">
            <div className="flex flex-col items-center text-center max-w-4xl w-full gap-4 sm:gap-5 md:gap-6 p-5 sm:p-7 md:p-8 rounded-3xl sm:rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-2xl bg-[var(--card-bg)] transition-all duration-300">
                
                <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full border-4 overflow-hidden shadow-xl border-[var(--accent-color)] shrink-0">
                    <img src={perfilImg} alt={hero.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex flex-col items-center text-[var(--text-color)] w-full">
                    <span className="text-xs sm:text-sm md:text-lg font-semibold tracking-widest uppercase text-[var(--accent-color)] mb-1 sm:mb-2">
                        {hero.greeting}
                    </span>
                    
                    <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-1 sm:mb-2">
                        {hero.name}
                    </h1>
                    
                    <h2 className="text-base sm:text-xl md:text-2xl font-light opacity-90 mb-4 sm:mb-6 max-w-xl">
                        {hero.role}
                    </h2>
                    
                    <p className="text-sm sm:text-base md:text-lg leading-relaxed opacity-80 max-w-2xl mb-5 sm:mb-8 px-2">
                        {hero.description}
                    </p>

                    <div className="flex items-center gap-2 text-xs sm:text-sm md:text-base text-[var(--accent-color)] font-medium mb-6 bg-[var(--bg-color)]/60 px-3.5 py-1.5 rounded-full border border-gray-500/20 shadow-sm">
                        <FiMapPin className="text-sm sm:text-base shrink-0" />
                        <span>Aguascalientes, México</span>
                    </div>

                    {/* Botones de acción social y CV */}
                    <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
                        <a 
                            href="https://github.com/6rand0n" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            title="GitHub"
                            aria-label="GitHub de Brandon Dávila"
                            className="p-3 sm:px-4 sm:py-2 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)] bg-[var(--bg-color)]/40 border border-gray-500/10 flex items-center justify-center min-w-[44px] min-h-[44px]"
                        >
                            <FiGithub className="text-2xl sm:text-3xl md:text-4xl" />
                        </a>

                        <a 
                            href="https://linkedin.com/in/brandon-dávila-0a2603199" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            title="LinkedIn"
                            aria-label="LinkedIn de Brandon Dávila"
                            className="p-3 sm:px-4 sm:py-2 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)] bg-[var(--bg-color)]/40 border border-gray-500/10 flex items-center justify-center min-w-[44px] min-h-[44px]"
                        >
                            <FiLinkedin className="text-2xl sm:text-3xl md:text-4xl" />
                        </a>

                        <a 
                            href="mailto:brandonjavier03@gmail.com" 
                            title="E-Mail"
                            aria-label="Correo electrónico de Brandon Dávila"
                            className="p-3 sm:px-4 sm:py-2 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)] bg-[var(--bg-color)]/40 border border-gray-500/10 flex items-center justify-center min-w-[44px] min-h-[44px]"
                        >
                            <FiMail className="text-2xl sm:text-3xl md:text-4xl" />
                        </a>

                        <a 
                            href={`${import.meta.env.BASE_URL}CV_BrandonDavila.pdf`} 
                            download 
                            title="Descargar CV"
                            aria-label="Descargar CV en PDF"
                            className="p-3 sm:px-4 sm:py-2 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)] bg-[var(--bg-color)]/40 border border-gray-500/10 flex items-center justify-center min-w-[44px] min-h-[44px]"
                        >
                            <TbFileCv className="text-2xl sm:text-3xl md:text-4xl" />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Hero