import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Hero } from '@/sections/Hero'
import { Experience } from '@/sections/Experience'
import { Projects } from '@/sections/Projects'
import { Stack } from '@/sections/Stack'
import { AIWorkflow } from '@/sections/AIWorkflow'
import { Hobbies } from '@/sections/Hobbies'

function App() {
  return (
    <>
      {/* Primer tabulador de la página: requisito de accesibilidad para
          saltarse la navegación repetida. */}
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-fg"
      >
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido">
        <Hero />
        <Experience />
        <Projects />
        <Stack />
        <AIWorkflow />
        <Hobbies />
      </main>

      <Footer />
    </>
  )
}

export default App
