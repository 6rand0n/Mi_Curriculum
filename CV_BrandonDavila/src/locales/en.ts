export const en = {

    global: {
        nav: {
            home: 'Home',
            certifications: 'Certifications',
            portfolio: 'Portfolio'
        },
        footer: '...'
    },

    hero: {
        greeting: 'Hello, I am',
        name: 'Brandon Javier Becerra Dávila',
        role: 'Web Developer & Computer Systems Engineering Student',
        description: 'Passionate about building scalable web applications, databases, and process automation.',
    },
    
    skills: {
        title: 'Skills & Technologies',
        softSkills: [
            'Fast Learner',
            'Agile Comprehension',
            'Attention to Detail',
            'Logical Reasoning'
        ],
        languagesTitle: 'Languages',
        languages: [
            { name: 'Spanish', level: 'C2 (Native)' },
            { name: 'English', level: 'B1 (Intermediate)' }
        ]
    },

    experience: {
        title: 'Journey',
        workTitle: 'Experience',
        educationTitle: 'Education',
        work: [
            {
                role: 'Web Developer (Internship / Freelance)',
                company: 'Triangulum Software',
                period: 'Mar 2026 - Present',
                description: 'Web application development using ASP.NET Web Forms architecture, C#, Angular, and database management in SQL Server.'
            },
            {
                role: 'Cellular Telephony Sales Representative',
                company: 'Oui',
                period: 'Oct 2021 - Mar 2023',
                description: 'Organization of product displays, promotion, and sales of mobile telecommunications equipment and services.'
            }
        ],
        education: [
            {
                degree: 'Computer Systems Engineering',
                institution: 'Universidad Autónoma de Aguascalientes',
                period: 'Aug 2023 - Present'
            },
            {
                degree: 'Programming Technician',
                institution: 'CETis No. 80 Ignacio López Rayon',
                period: 'Aug 2018 - Jun 2021'
            }
        ]
    },

    certifications: {
        title: 'Certifications',
        viewButton: 'View Certificate',
        list: [
            {
                title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
                issuer: 'Oracle',
                date: 'August 2026',
                image: '/certs/oracle-ai.jpg', 
                link: '/certs/oracle-ai.pdf'
            },
            {
                title: 'Google IT Support',
                issuer: 'Google',
                date: 'May 2025',
                image: '/certs/google-it.jpg',
                link: '/certs/google-it.pdf'
            },
            {
                title: 'Google Cybersecurity',
                issuer: 'Google',
                date: 'April 2025',
                image: '/certs/google-cybersecurity.jpg',
                link: '/certs/google-cybersecurity.pdf'
            },
            {
                title: 'Google Cloud Computing Foundations',
                issuer: 'Google',
                date: 'May 2024',
                image: '/certs/google-cloud.jpg',
                link: '/certs/google-cloud.pdf'
            },
            {
                title: 'Blockchain Consultant Professional',
                issuer: 'Blockdemy',
                date: 'November 2023',
                image: '/certs/blockchain.jpg',
                link: '/certs/blockchain.pdf'
            },
            {
                title: 'Artificial Intelligence and Data Science',
                issuer: 'Blockdemy',
                date: 'November 2023',
                image: '/certs/ai-data.jpg',
                link: '/certs/ai-data.pdf'
            }
        ]
    },

    portfolio: {
        title: 'Projects',
        demoButton: 'Website',
        githubButton: 'GitHub',
        projects: [
            {
                title: 'RAG Agent for PDF Queries',
                description: 'RAG agent developed in Python that allows querying information in PDF documents using natural language. Implements the Retrieval-Augmented Generation architecture with LangChain.',
                image: '/projects/rag-agent.png',
                tech: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'Docker'],
                github: 'https://github.com/6rand0n/AgenteRAG',
                demo: ''
            },
            {
                title: 'DevProfile',
                description: 'Web application to dynamically create professional resumes through interactive forms. It allows real-time CV previewing, statistics generation, and PDF exporting.',
                image: '/projects/dev-profile.jpg',
                tech: ['React', 'Tailwind CSS', 'jsPDF', 'Recharts'],
                github: 'https://github.com/Gael1435/Proyecto_Final_Tecnologias_Web',
                demo: 'https://proyecto-final-tecnologias-web.vercel.app/'
            }
        ]
    }
}