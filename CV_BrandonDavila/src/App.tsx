import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AppRouter } from '@/app/AppRouter'
import { useThemeStore } from "@/store/useThemeStore";
import Navbar from '@/components/Navbar'

function App() {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.body.className = `theme-${theme}`;
  }, [theme]);

  return (
    <>
      <BrowserRouter>
      
        {/* Contenedor de Fondos Fijos */}
        <div className="fixed inset-0 -z-10 pointer-events-none bg-[var(--bg-color)] transition-colors duration-500">
          <div 
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
              theme === 'forest' ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: "url('/wallpapers/forest.jpg')" }}
          />
          <div 
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
              theme === 'snow' ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: "url('/wallpapers/snow.jpg')" }}
          />
          <div 
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
              theme === 'chess' ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: "url('/wallpapers/chess.jpg')" }}
          />
          
          {/* Overlay que se anima mediante CSS variables */}
          <div 
            className="absolute inset-0 transition-colors duration-700 ease-in-out" 
            style={{ backgroundColor: 'var(--bg-overlay)' }} 
          />
        </div>

        {/* Contenido */}

        <Navbar />
        <AppRouter />

      </BrowserRouter>
    </>
  )
}

export default App
