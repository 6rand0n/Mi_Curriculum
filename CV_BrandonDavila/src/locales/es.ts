export const es = {

    global: {
        nav: {
            home: 'Inicio',
            certifications: 'Certificaciones',
            portfolio: 'Portafolio'
        },
        footer: '...'
    },

    hero: {
        greeting: 'Hola, soy',
        name: 'Brandon Javier Becerra Dávila',
        role: 'Desarrollador Web & Estudiante de Ing. en Sistemas',
        description: 'Apasionado por la creación de aplicaciones web escalables, bases de datos y la automatización de procesos.',
    },

    skills: {
        title: 'Habilidades & Tecnologías',
        softSkills: [
            'Aprendizaje rápido',
            'Comprensión ágil',
            'Cuidado al detalle',
            'Razonamiento lógico'
        ],
        languagesTitle: 'Idiomas',
        languages: [
            { name: 'Español', level: 'C2 (Nativo)' },
            { name: 'Inglés', level: 'B1 (Intermedio)' }
        ]
    },

    experience: {
        title: 'Trayectoria',
        workTitle: 'Experiencia',
        educationTitle: 'Educación',
        work: [
            {
                role: 'Desarrollador Web (Prácticas / Freelance)',
                company: 'Triangulum Software',
                period: 'Mar 2026 - Presente',
                description: 'Desarrollo de aplicaciones web utilizando la arquitectura de ASP.NET Web Forms, C#, Angular y administración de bases de datos en SQL Server.'
            },
            {
                role: 'Promotor de Telefonía Celular',
                company: 'Oui',
                period: 'Oct 2021 - Mar 2023', 
                description: 'Organización de exhibiciones, promoción y venta de equipos y servicios de telefonía celular.'
            }
        ],
        education: [
            {
                degree: 'Ingeniería en Sistemas Computacionales',
                institution: 'Universidad Autónoma de Aguascalientes',
                period: 'Ago 2023 - Presente'
            },
            {
                degree: 'Técnico en Programación',
                institution: 'CETis No. 80 Ignacio López Rayon',
                period: 'Ago 2018 - Jun 2021'
            }
        ]
    },

    certifications: {
        title: 'Certificaciones',
        viewButton: 'Ver Certificado',
        list: [
            {
                title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
                issuer: 'Oracle',
                date: 'Agosto 2026',
                image: '/certs/oracle-ai.jpg', 
                link: '/certs/oracle-ai.pdf' 
            },
            {
                title: 'Soporte de T.I. de Google',
                issuer: 'Google',
                date: 'Mayo 2025',
                image: '/certs/google-it.jpg',
                link: '/certs/google-it.pdf'
            },
            {
                title: 'Ciberseguridad de Google',
                issuer: 'Google',
                date: 'Abril 2025',
                image: '/certs/google-cybersecurity.jpg',
                link: '/certs/google-cybersecurity.pdf'
            },
            {
                title: 'Google Cloud Computing Foundations',
                issuer: 'Google',
                date: 'Mayo 2024',
                image: '/certs/google-cloud.jpg',
                link: '/certs/google-cloud.pdf'
            },
            {
                title: 'Blockchain Consultant Professional',
                issuer: 'Blockdemy',
                date: 'Noviembre 2023',
                image: '/certs/blockchain.jpg',
                link: '/certs/blockchain.pdf'
            },
            {
                title: 'Inteligencia Artificial y Data Science',
                issuer: 'Blockdemy',
                date: 'Noviembre 2023',
                image: '/certs/ai-data.jpg',
                link: '/certs/ai-data.pdf'
            }
        ]
    },

    portfolio: {
        title: 'Proyectos',
        demoButton: 'Sitio Web',
        githubButton: 'GitHub',
        projects: [
            {
                title: 'Agente RAG para Consulta de PDFs',
                description: 'Agente RAG desarrollado en Python que permite consultar información en documentos PDF mediante lenguaje natural. Implementa la arquitectura Retrieval-Augmented Generation con LangChain.',
                image: '/projects/rag-agent.png', 
                tech: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'Docker'],
                github: 'https://github.com/6rand0n/AgenteRAG',
                demo: '' 
            },
            {
                title: 'DevProfile',
                description: 'Aplicación web para crear currículums profesionales dinámicamente mediante formularios interactivos. Permite visualizar el CV en tiempo real, generar estadísticas y exportar en PDF.',
                image: '/projects/dev-profile.jpg',
                tech: ['React', 'Tailwind CSS', 'jsPDF', 'Recharts'],
                github: 'https://github.com/Gael1435/Proyecto_Final_Tecnologias_Web',
                demo: 'https://proyecto-final-tecnologias-web.vercel.app/'
            }
        ]
    }
}