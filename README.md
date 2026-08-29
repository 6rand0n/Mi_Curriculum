# Brandon Dávila — Portafolio & CV Web

![React 19](https://img.shields.io/badge/React-19.2.6-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5.0-orange?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

Sitio web personal y portafolio de **Brandon Javier Becerra Dávila**, desarrollador web y estudiante de Ingeniería en Sistemas Computacionales. Diseñado con una estética moderna y una experiencia optimizada para dispositivos móviles y escritorio.

---

## Características Principales

- **Sistema Multi-Tema**
- **Experiencia Móvil Optimizada**
- **Soporte Bilingüe (Español / Inglés)**: Boton para alternar de idioma en tiempo real gestionado con Zustand sin recargar la página.
- **Showcase de Proyectos**: Fichas con las tecnologías utilizadas, enlaces a demos en vivo y repositorios de código en GitHub.
- **Galería de Certificaciones**: Enlaces directos a credenciales verificadas y certificados en PDF (Oracle, Google, Blockdemy).
- **Rendimiento & SEO**: Optimizado con Vite, metaetiquetas adaptadas y transiciones fluidas.

---

## Stack Tecnológico

| Categoría | Tecnologías |
| :--- | :--- |
| **Core & Framework** | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vitejs.dev/) |
| **Estilos & UI** | [Tailwind CSS v4](https://tailwindcss.com/), Glassmorphism, CSS Custom Properties |
| **Enrutamiento** | [React Router v7](https://reactrouter.com/) |
| **Estado Global** | [Zustand](https://zustand-demo.pmnd.rs/) (Temas y Lenguaje) |
| **Iconografía** | [React Icons](https://react-icons.github.io/react-icons/) (Simple Icons, Feather Icons, Tabler Icons) |
| **Testing** | [Vitest](https://vitest.dev/), [Testing Library](https://testing-library.com/) |

---

## Estructura del Proyecto

```text
CV_BrandonDavila/
├── public/                # Archivos estáticos públicos (PDFs, certificados, fondos)
│   ├── certs/             # Imágenes y PDFs de certificaciones
│   ├── projects/          # Capturas de pantalla de proyectos
│   └── wallpapers/        # Fondos temáticos (forest, snow, chess)
├── src/
│   ├── app/               # Configuración de enrutamiento (AppRouter)
│   ├── assets/            # Recursos e imágenes locales
│   ├── components/        # Componentes reutilizables
│   │   ├── Experience.tsx # Sección de trayectoria laboral y educación
│   │   ├── Hero.tsx       # Sección principal con presentación y redes
│   │   ├── Navbar.tsx     # Barra de navegación responsive con menú móvil
│   │   ├── ScrollToTop.tsx# Restauración de scroll y botón flotante
│   │   └── Skills.tsx     # Habilidades, soft skills y carruseles
│   ├── hooks/             # Custom Hooks (useTranslation, etc.)
│   ├── locales/           # Diccionarios de traducción (es.ts, en.ts)
│   ├── pages/             # Vistas principales
│   │   ├── Certifications.tsx # Página de certificaciones
│   │   ├── Home.tsx           # Página principal (Hero + Skills + Experience)
│   │   └── Portfolio.tsx      # Página de proyectos
│   ├── store/             # Stores de Zustand (useLanguageStore, useThemeStore)
│   ├── themes/            # Registro y definición de temas
│   ├── types/             # Definiciones de tipos TypeScript
│   ├── App.tsx            # Componente raíz con contenedor de fondos dinámicos
│   ├── index.css          # Estilos globales, animaciones y tokens CSS
│   └── main.tsx           # Punto de entrada de la aplicación
├── package.json           # Dependencias y scripts
├── tsconfig.json          # Configuración de TypeScript
└── vite.config.ts         # Configuración del bundler Vite
```

---

## Instalación y Ejecución Local

### Prerrequisitos
- [Node.js](https://nodejs.org/) (versión 18 o superior)
- [npm](https://www.npmjs.com/) o [pnpm](https://pnpm.io/)

### Pasos

1. **Clonar el repositorio**:
   ```bash
   git clone https://github.com/6rand0n/CV.git
   cd CV/CV_BrandonDavila
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:5173](http://localhost:5173) en tu navegador para ver la aplicación.

4. **Compilar para producción**:
   ```bash
   npm run build
   ```

5. **Previsualizar la compilación de producción**:
   ```bash
   npm run preview
   ```

6. **Ejecutar pruebas unitarias**:
   ```bash
   npm run test
   ```

---

## Optimizaciones de Experiencia Móvil

- **Navegación Compacta**: Header superior con botón de menú hamburguesa accesible.
- **Scroll Táctil Adaptado**: Eliminación de bloqueos de `scroll-snap` rígidos en resoluciones móviles para permitir exploración fluida en cualquier tamaño de pantalla.
- **Certificaciones con Interacción Táctil**: Soporte directo para abrir enlaces y certificados en dispositivos sin cursor ni soporte de hover.

---

## Contacto

- **Autor**: Brandon Javier Becerra Dávila
- **Ubicación**: Aguascalientes, México
- **LinkedIn**: [brandon-dávila-0a2603199](https://linkedin.com/in/brandon-d%C3%A1vila-0a2603199)
- **GitHub**: [@6rand0n](https://github.com/6rand0n)
- **Email**: [brandonjavier03@gmail.com](mailto:brandonjavier03@gmail.com)

---