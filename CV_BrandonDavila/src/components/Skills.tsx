import { useTranslation } from '@/hooks/useTranslation'
import { 
    SiReact, SiAngular, SiTypescript, SiJavascript, SiHtml5, SiCss, 
    SiDotnet, SiPython, SiNodedotjs, SiExpress,
    SiMysql, SiMongodb, SiDocker, SiGit, SiGithub, SiPostman
} from 'react-icons/si'
import { TbBrandCSharp } from 'react-icons/tb'
import { DiMsqlServer } from 'react-icons/di'
import { FiLayout, FiServer } from 'react-icons/fi'

// Listas de tecnologías organizadas
const frontendTech = [
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'Angular', icon: SiAngular, color: '#DD0031' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'ASP.NET Web Forms', icon: FiLayout, color: '#512BD4' },
    { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: SiCss, color: '#1572B6' },
];

const backendAndTools = [
    { name: 'C#', icon: TbBrandCSharp, color: '#239120' },
    { name: '.NET', icon: SiDotnet, color: '#512BD4' },
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'Express', icon: SiExpress, color: '#000000' },
    { name: 'REST APIs', icon: FiServer, color: '#0096D6' },
    { name: 'SQL Server', icon: DiMsqlServer, color: '#CC2927' },
    { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    { name: 'Git', icon: SiGit, color: '#F05032' },
    { name: 'GitHub', icon: SiGithub, color: '#181717' },
    { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
];

const Skills = () => {
    const { skills } = useTranslation()

    // Función para renderizar un carrusel doble para efecto infinito
    const renderMarquee = (techList: typeof frontendTech, directionClass: string) => (
        <div className="w-full overflow-hidden flex relative group py-1">
            <div className={`flex gap-4 sm:gap-6 md:gap-8 ${directionClass}`}>
                {/* Renderizamos la lista dos veces para crear la ilusión de ciclo infinito */}
                {[...techList, ...techList].map((tech, index) => (
                    <div 
                        key={`${tech.name}-${index}`} 
                        className="flex flex-col items-center justify-center gap-2 sm:gap-3 min-w-[95px] sm:min-w-[110px] md:min-w-[120px] p-3 sm:p-4 rounded-xl bg-[var(--card-bg)] border border-gray-500/20 shadow-[0_4px_16px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_25px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.25)] hover:border-[var(--accent-color)] select-none"
                    >
                        <tech.icon className="text-3xl sm:text-4xl transition-colors duration-300" style={{ color: tech.color }} />
                        <span className="font-semibold text-xs sm:text-sm text-[var(--text-color)] text-center leading-tight">
                            {tech.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )

    return (
        <section className="snap-center min-h-[calc(100vh-4.5rem)] md:min-h-screen flex flex-col justify-center items-center py-10 sm:py-16 md:py-20 px-3 sm:px-4 overflow-hidden">

            <div className="flex flex-col items-center max-w-4xl w-full p-3.5 sm:p-4 rounded-2xl sm:rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-xl bg-[var(--card-bg)] transition-all duration-300 mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-[var(--text-color)] text-center">
                    {skills.title}
                </h2>
            </div>

            {/* Badges de Soft Skills */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 p-2 sm:p-4 mb-4 sm:mb-6 max-w-4xl">
                {skills.softSkills.map((skill, index) => (
                    <span 
                        key={index}
                        className="px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm md:text-base font-medium tracking-wide bg-[var(--bg-color)]/80 border border-[var(--accent-color)] text-[var(--accent-color)] shadow-[0_0_10px_var(--accent-color)]/15 transition-all duration-300 hover:bg-[var(--accent-color)] hover:text-[var(--bg-color)] cursor-default select-none"
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* Idiomas */}
            <div className="w-full flex flex-col items-center mb-8 sm:mb-12">
                <div className="w-fit px-5 sm:px-8 py-1.5 sm:py-2.5 rounded-full backdrop-blur-xl border border-gray-500/20 shadow-md bg-[var(--card-bg)] mb-3 sm:mb-5 transition-all duration-300">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-[var(--accent-color)] uppercase tracking-wider">
                        {skills.languagesTitle}
                    </h3>
                </div>
                <div className="flex flex-wrap justify-center gap-3 sm:gap-6 w-full max-w-xl px-2">
                    {skills.languages.map((lang, index) => (
                        <div key={index} className="flex-1 min-w-[130px] flex flex-col items-center bg-[var(--bg-color)]/80 px-4 py-2 sm:px-6 sm:py-3 rounded-xl border border-gray-500/10 shadow-sm">
                            <span className="font-bold text-[var(--text-color)] text-sm sm:text-base md:text-lg">{lang.name}</span>
                            <span className="text-xs sm:text-sm opacity-75">{lang.level}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Carruseles de Tecnologías */}
            <div className="w-full max-w-6xl flex flex-col gap-4 sm:gap-6 md:gap-8 relative">
                {renderMarquee(frontendTech, 'animate-marquee-left')}
                {renderMarquee(backendAndTools, 'animate-marquee-right')}
            </div>
        </section>
    )
}

export default Skills