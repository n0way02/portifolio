import Hero from '@/components/sections/Hero'
import TechMarquee from '@/components/TechMarquee'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Certificates from '@/components/sections/Certificates'
import Contact from '@/components/sections/Contact'

export const dynamic = 'force-dynamic'

export default function Home() {
  const emailConfig = {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '',
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '',
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '',
  }

  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <Projects />
      <Certificates />
      <Contact emailConfig={emailConfig} />
    </>
  )
}
