import { useTranslation } from '@/hooks/useTranslation'
import { FiCalendar } from 'react-icons/fi'

const Experience = () => {
    const { experience } = useTranslation()

    return (
        <section className="snap-center min-h-screen flex flex-col justify-center py-12 px-4 pt-24">
            <div className="mx-auto mb-10 px-5 py-3 rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-2xl bg-[var(--card-bg)] text-center transition-all duration-300">
                <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--text-color)]">
                    {experience.title}
                </h2>
            </div>

            <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-center gap-3 mb-2 px-6 py-3 rounded-full text-lg md:text-xl font-bold tracking-wide bg-[var(--bg-color)] border border-[var(--accent-color)] text-[var(--accent-color)] shadow-[0_0_15px_var(--accent-color)]/20">
                        <h3>{experience.workTitle}</h3>
                    </div>

                    {experience.work.map((job, index) => (
                        <div key={index} className="p-6 rounded-2xl backdrop-blur-md bg-[var(--card-bg)]/100 border border-gray-500/20 shadow-lg hover:border-[var(--accent-color)]/50 transition-colors">
                            <h4 className="text-xl font-bold text-[var(--text-color)] mb-1">{job.role}</h4>
                            <span className="text-[var(--accent-color)] font-medium mb-3 block">{job.company}</span>
                            <div className="flex items-center gap-2 text-sm opacity-70 mb-4">
                                <FiCalendar />
                                <span>{job.period}</span>
                            </div>
                            <p className="opacity-80 leading-relaxed text-sm md:text-base">
                                {job.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-center gap-3 mb-2 px-6 py-3 rounded-full text-lg md:text-xl font-bold tracking-wide bg-[var(--bg-color)] border border-[var(--accent-color)] text-[var(--accent-color)] shadow-[0_0_15px_var(--accent-color)]/20">
                        <h3>{experience.educationTitle}</h3>
                    </div>

                    {experience.education.map((edu, index) => (
                        <div key={index} className="p-6 rounded-2xl backdrop-blur-md bg-[var(--card-bg)]/100 border border-gray-500/20 shadow-lg hover:border-[var(--accent-color)]/50 transition-colors">
                            <h4 className="text-xl font-bold text-[var(--text-color)] mb-1">{edu.degree}</h4>
                            <span className="text-[var(--accent-color)] font-medium mb-3 block">{edu.institution}</span>
                            <div className="flex items-center gap-2 text-sm opacity-70">
                                <FiCalendar />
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