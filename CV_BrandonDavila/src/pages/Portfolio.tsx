import { useTranslation } from '@/hooks/useTranslation'
import { FiGithub, FiExternalLink, FiCpu, FiDatabase, FiFileText, FiPieChart } from 'react-icons/fi'
import { SiPython, SiFastapi, SiDocker, SiReact, SiTailwindcss, SiReactrouter } from 'react-icons/si'

const Portfolio = () => {
    const { portfolio } = useTranslation()

    // Función para renderizar iconos según el nombre de la tecnología
    const getTechIcon = (tech: string) => {
        switch (tech) {
            case 'Python': return <SiPython className="text-[#3776AB]" />
            case 'FastAPI': return <SiFastapi className="text-[#009688]" />
            case 'Docker': return <SiDocker className="text-[#2496ED]" />
            case 'React': return <SiReact className="text-[#61DAFB]" />
            case 'Tailwind CSS': return <SiTailwindcss className="text-[#06B6D4]" />
            case 'React Router': return <SiReactrouter className="text-[#CA4245]" />
            case 'LangChain': return <FiCpu className="text-gray-400" />
            case 'FAISS': return <FiDatabase className="text-gray-400" />
            case 'jsPDF': return <FiFileText className="text-gray-400" />
            case 'Recharts': return <FiPieChart className="text-[#FF7300]" />
            default: return <FiCpu className="text-gray-400" />
        }
    }

	// Función para adaptar la ruta al base path de GitHub Pages
	const formatUrl = (path: string) => {
        if (!path || path.startsWith('http://') || path.startsWith('https://')) {
            return path;
        }
        return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
    }

    return (
        <main className="min-h-screen pt-2 sm:pt-4 pb-16 px-3 sm:px-6 md:px-8 max-w-7xl mx-auto">
            
            <div className="mx-auto mb-8 sm:mb-12 md:mb-16 px-6 sm:px-10 py-3 sm:py-5 rounded-2xl sm:rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-xl bg-[var(--card-bg)] text-center w-fit">
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-color)]">
                    {portfolio.title}
                </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
                {portfolio.projects.map((project, index) => (
                    <div 
                        key={index} 
                        className="flex flex-col items-center p-4 sm:p-6 md:p-8 rounded-3xl sm:rounded-[2.5rem] backdrop-blur-xl bg-[var(--card-bg)] border border-gray-500/20 shadow-2xl hover:border-[var(--accent-color)]/50 transition-colors duration-300"
                    >
                        <div className="w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden mb-5 sm:mb-8 bg-black/50 border border-gray-500/20 relative group">
                            <img 
                                src={formatUrl(project.image)} 
                                alt={project.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                        </div>

                        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[var(--text-color)] mb-4 sm:mb-6 text-center leading-snug">
                            {project.title}
                        </h3>

                        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                            {project.tech.map((t, i) => (
                                <span 
                                    key={i} 
                                    className="flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-gray-500/30 text-xs sm:text-sm font-medium text-[var(--text-color)] bg-[var(--bg-color)]/60 shadow-sm"
                                >
                                    {getTechIcon(t)} 
                                    {t}
                                </span>
                            ))}
                        </div>

                        <p className="text-xs sm:text-sm md:text-base opacity-80 text-center mb-6 sm:mb-8 flex-grow leading-relaxed max-w-lg">
                            {project.description}
                        </p>

                        {/* Botones */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full mt-auto">
                            {project.demo && (
                                <a 
                                    href={project.demo} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex-1 flex justify-center items-center gap-2 bg-[var(--accent-color)] text-[var(--bg-color)] py-2.5 sm:py-3 px-4 rounded-full font-bold hover:brightness-110 active:scale-95 transition-all shadow-lg text-sm sm:text-base min-h-[44px]"
                                >
                                    <span>{portfolio.demoButton}</span>
                                    <FiExternalLink className="text-lg sm:text-xl" />
                                </a>
                            )}
                            
                            {project.github && (
                                <a 
                                    href={project.github} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex-1 flex justify-center items-center gap-2 bg-transparent border-2 border-gray-500/30 text-[var(--text-color)] py-2.5 sm:py-3 px-4 rounded-full font-bold hover:border-[var(--text-color)] hover:bg-gray-500/10 active:scale-95 transition-all text-sm sm:text-base min-h-[44px]"
                                >
                                    <span>{portfolio.githubButton}</span>
                                    <FiGithub className="text-lg sm:text-xl" />
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </main>
    )
}

export default Portfolio