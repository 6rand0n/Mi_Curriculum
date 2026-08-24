import { useTranslation } from '@/hooks/useTranslation'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { TbFileCv } from 'react-icons/tb'
import perfilImg from '@/assets/perfil.jpg'

const Hero = () => {
    const { hero } = useTranslation()

    return (
        <header className="min-h-[80vh] flex items-center justify-center p-8">
            <div className="flex flex-col items-center text-center max-w-4xl gap-8 p-10 md:p-14 rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-2xl bg-[var(--card-bg)] transition-all duration-300">
                
                <div className="w-40 h-40 rounded-full border-4 overflow-hidden shadow-xl border-[var(--accent-color)]">
                    <img src={perfilImg} alt={hero.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex flex-col items-center text-[var(--text-color)]">
                    <span className="text-lg md:text-xl font-medium tracking-widest uppercase text-[var(--accent-color)] mb-2">
                        {hero.greeting}
                    </span>
                    
                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-2">
                        {hero.name}
                    </h1>
                    
                    <h2 className="text-xl md:text-2xl font-light opacity-90 mb-6">
                        {hero.role}
                    </h2>
                    
                    <p className="text-lg leading-relaxed opacity-75 max-w-2xl mb-8">
                        {hero.description}
                    </p>

                    {/* Botones */}
                    <div className="flex gap-4 justify-center flex-wrap">
                        <a 
                            href="https://github.com/6rand0n" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            title="GitHub"
                            className="p-4 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)]"
                        >
                            <FiGithub className="text-4xl" />
                        </a>

                        <a 
                            href="https://linkedin.com/in/brandon-dávila-0a2603199" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            title="LinkedIn"
                            className="p-4 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)]"
                        >
                            <FiLinkedin className="text-4xl" />
                        </a>

                        <a 
                            href="mailto:brandonjavier03@gmail.com" 
                            title="E-Mail"
                            className="p-4 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)]"
                        >
                            <FiMail className="text-4xl" />
                        </a>

                        <a 
                            href="/CV_BrandonDavila.pdf" 
                            download 
                            title="CV"
                            className="p-4 rounded-2xl text-[var(--text-color)] transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:bg-[var(--accent-color)]/20 hover:shadow-[0_0_25px_var(--accent-color)]"
                        >
                            <TbFileCv className="text-4xl" />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Hero