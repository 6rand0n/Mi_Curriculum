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
        <main className="min-h-screen pt-4 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
            
            <div className="mx-auto mb-16 px-10 py-5 rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-2xl bg-[var(--card-bg)] text-center w-fit">
                <h1 className="text-3xl md:text-5xl font-extrabold text-[var(--text-color)]">
                    {portfolio.title}
                </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {portfolio.projects.map((project, index) => (
                    <div 
                        key={index} 
                        className="flex flex-col items-center p-6 md:p-8 rounded-[2.5rem] backdrop-blur-xl bg-[var(--card-bg)] border border-gray-500/20 shadow-2xl hover:border-[var(--accent-color)]/50 transition-colors duration-300"
                    >
                        <div className="w-full aspect-video rounded-2xl overflow-hidden mb-8 bg-black/50 border border-gray-500/20 relative group">
                            <img 
                                src={formatUrl(project.image)} 
                                alt={project.title} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                        </div>

                        <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-color)] mb-6 text-center">
                            {project.title}
                        </h3>

                        <div className="flex flex-wrap justify-center gap-3 mb-6">
                            {project.tech.map((t, i) => (
                                <span 
                                    key={i} 
                                    className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-500/30 text-sm font-semibold text-[var(--text-color)] bg-[var(--bg-color)]/50 shadow-sm"
                                >
                                    {getTechIcon(t)} 
                                    {t}
                                </span>
                            ))}
                        </div>

                        <p className="text-sm md:text-base opacity-80 text-center mb-8 flex-grow leading-relaxed max-w-lg">
                            {project.description}
                        </p>

                        {/* Botones */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full mt-auto">
                            {project.demo && (
                                <a 
                                    href={project.demo} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex-1 flex justify-center items-center gap-2 bg-[var(--accent-color)] text-[var(--bg-color)] py-3 rounded-full font-bold hover:brightness-110 transition-all shadow-lg"
                                >
                                    <span>{portfolio.demoButton}</span>
                                    <FiExternalLink className="text-xl" />
                                </a>
                            )}
                            
                            {project.github && (
                                <a 
                                    href={project.github} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex-1 flex justify-center items-center gap-2 bg-transparent border-2 border-gray-500/30 text-[var(--text-color)] py-3 rounded-full font-bold hover:border-[var(--text-color)] hover:bg-gray-500/10 transition-all"
                                >
                                    <span>{portfolio.githubButton}</span>
                                    <FiGithub className="text-xl" />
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