import Hero         from '../components/Hero'
import Skills       from '../components/Skills'
import Experience   from '../components/Experience'
import Education    from '../components/Education'
import Projects     from '../components/Projects'
import Services     from '../components/Services'
import Testimonials from '../components/Testimonials'
import Contact      from '../components/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <hr className="divider" />
      <Skills />
      <hr className="divider" />
      <Experience />
      <hr className="divider" />
      <Education />
      <hr className="divider" />
      <Projects />
      <hr className="divider" />
      <Services />
      <hr className="divider" />
      <Testimonials />
      <hr className="divider" />
      <Contact />
    </>
  )
}
