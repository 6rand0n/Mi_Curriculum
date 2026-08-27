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
        <main className="min-h-screen pt-5 pb-15 px-4 md:px-8 max-w-7xl mx-auto">
            
            <div className="mx-auto mb-16 px-10 py-5 rounded-[2rem] backdrop-blur-xl border border-gray-500/20 shadow-2xl bg-[var(--card-bg)] text-center w-fit">
                <h1 className="text-3xl md:text-5xl font-extrabold text-[var(--text-color)]">
                    {certifications.title}
                </h1>
            </div>

            {/* Grid de Certificados */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {certifications.list.map((cert, index) => (
                    <div key={index} 
                        className="group relative h-72 md:h-80 rounded-3xl overflow-hidden border border-gray-500/30 shadow-lg cursor-pointer bg-[var(--bg-color)]"
                    >
                        <img 
                            src={formatUrl(cert.image)} 
                            alt={cert.title} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        {/* Gradiente inferior para proteger el texto */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />

                        {/* Capa de desenfoque y botón central (Aparece en Hover) */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm bg-black/40">
                            <a 
                                href={formatUrl(cert.link)} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[var(--accent-color)] text-[var(--bg-color)] transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_20px_var(--accent-color)]/50"
                            >
                                <FiExternalLink className="text-xl" />
                                <span>{certifications.viewButton}</span>
                            </a>
                        </div>

                        {/* Título, Emisor y Fecha */}
                        <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-0 transition-transform duration-300">
                            <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-md">
                                {cert.title}
                            </h3>
                            <div className="flex justify-between items-center text-gray-300 text-sm md:text-base font-medium">
                                <span className="text-[var(--accent-color)]">{cert.issuer}</span>
                                <span>{cert.date}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    )
}

export default Certifications