import { useLayoutEffect } from 'react'
import Experience from '@/components/Experience'
import Hero from '@/components/Hero'
import Skills from '@/components/Skills'

const Home = () => {
  useLayoutEffect(() => {
    document.documentElement.style.scrollSnapType = 'y mandatory'
    
    return () => {
      document.documentElement.style.scrollSnapType = 'none'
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
