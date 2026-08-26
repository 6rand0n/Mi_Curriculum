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
        <div className="w-full overflow-hidden flex relative group mask-image-fade">
            <div className={`flex gap-8 ${directionClass}`}>
                {/* Renderizamos la lista dos veces para crear la ilusión de ciclo infinito */}
                {[...techList, ...techList].map((tech, index) => (
                    <div 
                        key={`${tech.name}-${index}`} 
                        className="flex flex-col items-center justify-center gap-3 min-w-[120px] p-4 rounded-xl bg-[var(--card-bg)] border border-gray-500/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:border-[var(--accent-color)]"
                    >
                        <tech.icon className="text-4xl transition-colors duration-300" style={{ color: tech.color }} />
                        <span className="font-semibold text-sm text-[var(--text-color)] text-center">
                            {tech.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )

    return (
        <section className="snap-center min-h-screen flex flex-col justify-center items-center py-20 px-4 overflow-hidden pt-24">

            <div className="flex flex-col items-center max-w-4xl w-full p-4 rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-2xl bg-[var(--card-bg)] transition-all duration-300">
                <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-color)]">
                    {skills.title}
                </h2>
            </div>

            {/* Badges de Soft Skills */}
            <div className="flex flex-wrap justify-center gap-4 p-4 mb-4 max-w-4xl">
                {skills.softSkills.map((skill, index) => (
                    <span 
                        key={index}
                        className="px-6 py-2 rounded-full text-sm md:text-base font-medium tracking-wide bg-[var(--bg-color)] border border-[var(--accent-color)] text-[var(--accent-color)] shadow-[0_0_10px_var(--accent-color)]/20 transition-all duration-300 hover:bg-[var(--accent-color)] hover:text-[var(--bg-color)] cursor-default"
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* Idiomas */}
            <div className="w-full mb-8 flex flex-col items-center mb-20">
                <div className="w-fit px-8 py-2.5 rounded-full backdrop-blur-xl border border-gray-500/20 shadow-lg bg-[var(--card-bg)] mb-6 transition-all duration-300">
                    <h3 className="text-xl font-bold text-[var(--accent-color)] uppercase tracking-wider">
                        {skills.languagesTitle}
                    </h3>
                </div>
                <div className="flex flex-wrap justify-center gap-6">
                    {skills.languages.map((lang, index) => (
                        <div key={index} className="flex flex-col items-center bg-[var(--bg-color)]/80 px-6 py-3 rounded-xl border border-gray-500/10">
                        <span className="font-bold text-[var(--text-color)] text-lg">{lang.name}</span>
                        <span className="text-sm">{lang.level}</span>
                        </div>
                    ))}
                </div>
            </div>
            

            {/* Carruseles de Tecnologías */}
            <div className="w-full max-w-6xl flex flex-col gap-8 relative">
                {renderMarquee(frontendTech, 'animate-marquee-left')}
                {renderMarquee(backendAndTools, 'animate-marquee-right')}
            </div>
        </section>
    )
}

export default Skills