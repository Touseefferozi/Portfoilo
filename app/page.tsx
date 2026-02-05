"use client"

import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { CompanyShowcase } from "@/components/company-showcase"
import { Experience } from "@/components/experience"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Education } from "@/components/education"
import { Contact } from "@/components/contact"
import { Portfolio } from "@/components/portfolio"
import { WebProjects } from "@/components/web-projects"
import { MobileProjects } from "@/components/mobile-projects"
import { WhyChoose } from "@/components/why-choose"
import { Certifications } from "@/components/certifications"
import { IntroductionVideo } from "@/components/introduction-video"

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Navigation />
      <main className="overflow-hidden pt-20 md:pt-0 md:ml-48">
        <Hero />
        <CompanyShowcase />
        <IntroductionVideo />
        <Experience />
        <Skills />
        <Portfolio />
        <WebProjects />
        <MobileProjects />
        <Projects />
        <WhyChoose />
        <Certifications />
        <Education />
        <Contact />
      </main>

      <footer className="md:ml-48 py-8 px-4 md:px-8 border-t border-border text-center text-muted-foreground">
        <p>© 2025 Toseef Ferozi. All rights reserved.</p>
      </footer>
    </div>
  )
}
