import { useLayoutEffect } from 'react'
import Experience from '@/components/Experience'
import Hero from '@/components/Hero'
import Skills from '@/components/Skills'

const Home = () => {
  useLayoutEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')
    
    const applyScrollSnap = () => {
      if (mediaQuery.matches) {
        document.documentElement.style.scrollSnapType = 'y mandatory'
      } else {
        document.documentElement.style.scrollSnapType = 'none'
      }
    }

    applyScrollSnap()

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', applyScrollSnap)
    } else {
      mediaQuery.addListener(applyScrollSnap)
    }
    
    return () => {
      document.documentElement.style.scrollSnapType = 'none'
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', applyScrollSnap)
      } else {
        mediaQuery.removeListener(applyScrollSnap)
      }
    }
  }, [])

  return (
    <main>
      <Hero />
      <Skills />
      <Experience />
    </main>
  )
}

export default Home
