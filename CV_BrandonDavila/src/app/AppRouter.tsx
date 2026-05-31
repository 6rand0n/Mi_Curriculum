import { Routes, Route } from 'react-router-dom'

import Home from '@/pages/Home'
import Portfolio from '@/pages/Portfolio'
import Certifications from '@/pages/Certifications'

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/certifications" element={<Certifications />} />
        
        <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
      </Routes>
    </>
  )
}