import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { AppRouter } from '@/app/AppRouter'
import { useThemeStore } from "@/store/useThemeStore";
import Navbar from '@/components/Navbar'

function App() {
  const { theme } = useThemeStore();

  return (
    <>
      <BrowserRouter>
        <div className={`theme-${theme}`} >
          <Navbar />
        	<AppRouter />
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
