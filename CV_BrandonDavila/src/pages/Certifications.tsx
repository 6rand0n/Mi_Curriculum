import { useTranslation } from '@/hooks/useTranslation'
import { FiExternalLink } from 'react-icons/fi'

const Certifications = () => {
    const { certifications } = useTranslation()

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
                    {certifications.title}
                </h1>
            </div>

            {/* Grid de Certificados */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 md:gap-10">
                {certifications.list.map((cert, index) => (
                    <a 
                        key={index}
                        href={formatUrl(cert.link)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        aria-label={`Ver certificado: ${cert.title} emitido por ${cert.issuer}`}
                        className="group relative h-64 sm:h-72 md:h-80 rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-500/30 shadow-lg block bg-[var(--bg-color)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] active:scale-[0.98] transition-all duration-300"
                    >
                        <img 
                            src={formatUrl(cert.image)} 
                            alt={cert.title} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />

                        {/* Gradiente inferior para proteger la legibilidad del texto */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10" />

                        {/* Botón flotante superior derecho para móvil y feedback visual */}
                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-[var(--accent-color)] border border-[var(--accent-color)]/40 shadow-sm md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                                <FiExternalLink className="text-sm" />
                                <span>{certifications.viewButton}</span>
                            </span>
                        </div>

                        {/* Capa de desenfoque y botón central en Hover para Desktop */}
                        <div className="hidden md:flex absolute inset-0 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm bg-black/40">
                            <div className="flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[var(--accent-color)] text-[var(--bg-color)] transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 shadow-[0_0_20px_var(--accent-color)]/50">
                                <FiExternalLink className="text-xl" />
                                <span>{certifications.viewButton}</span>
                            </div>
                        </div>

                        {/* Título, Emisor y Fecha */}
                        <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6 md:p-8">
                            <h3 className="text-base sm:text-xl md:text-2xl font-bold text-white mb-1.5 sm:mb-2 drop-shadow-md leading-snug line-clamp-2">
                                {cert.title}
                            </h3>
                            <div className="flex justify-between items-center text-gray-300 text-xs sm:text-sm md:text-base font-medium">
                                <span className="text-[var(--accent-color)] font-semibold">{cert.issuer}</span>
                                <span className="opacity-90">{cert.date}</span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </main>
    )
}

export default Certifications