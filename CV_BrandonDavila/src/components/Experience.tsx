import { useTranslation } from '@/hooks/useTranslation'
import { FiCalendar } from 'react-icons/fi'

const Experience = () => {
    const { experience } = useTranslation()

    return (
        <section className="snap-center min-h-[calc(100vh-4.5rem)] md:min-h-screen flex flex-col justify-center py-10 sm:py-16 md:py-20 px-3 sm:px-6">
            <div className="mx-auto mb-6 sm:mb-8 md:mb-10 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl sm:rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-xl bg-[var(--card-bg)] text-center transition-all duration-300">
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[var(--text-color)]">
                    {experience.title}
                </h2>
            </div>

            <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                
                {/* Experiencia Laboral */}
                <div className="flex flex-col gap-4 sm:gap-6">
                    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-1 sm:mb-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-base sm:text-lg md:text-xl font-bold tracking-wide bg-[var(--bg-color)]/90 border border-[var(--accent-color)] text-[var(--accent-color)] shadow-[0_0_15px_var(--accent-color)]/20">
                        <h3>{experience.workTitle}</h3>
                    </div>

                    {experience.work.map((job, index) => (
                        <div key={index} className="p-4 sm:p-6 rounded-2xl backdrop-blur-md bg-[var(--card-bg)]/90 border border-gray-500/20 shadow-lg hover:border-[var(--accent-color)]/50 transition-colors">
                            <h4 className="text-lg sm:text-xl font-bold text-[var(--text-color)] mb-1 leading-snug">{job.role}</h4>
                            <span className="text-sm sm:text-base text-[var(--accent-color)] font-medium mb-2 sm:mb-3 block">{job.company}</span>
                            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm opacity-75 mb-3">
                                <FiCalendar className="shrink-0" />
                                <span>{job.period}</span>
                            </div>
                            <p className="opacity-85 leading-relaxed text-xs sm:text-sm md:text-base">
                                {job.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Educación */}
                <div className="flex flex-col gap-4 sm:gap-6">
                    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-1 sm:mb-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-base sm:text-lg md:text-xl font-bold tracking-wide bg-[var(--bg-color)]/90 border border-[var(--accent-color)] text-[var(--accent-color)] shadow-[0_0_15px_var(--accent-color)]/20">
                        <h3>{experience.educationTitle}</h3>
                    </div>

                    {experience.education.map((edu, index) => (
                        <div key={index} className="p-4 sm:p-6 rounded-2xl backdrop-blur-md bg-[var(--card-bg)]/90 border border-gray-500/20 shadow-lg hover:border-[var(--accent-color)]/50 transition-colors">
                            <h4 className="text-lg sm:text-xl font-bold text-[var(--text-color)] mb-1 leading-snug">{edu.degree}</h4>
                            <span className="text-sm sm:text-base text-[var(--accent-color)] font-medium mb-2 sm:mb-3 block">{edu.institution}</span>
                            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm opacity-75">
                                <FiCalendar className="shrink-0" />
                                <span>{edu.period}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Experience