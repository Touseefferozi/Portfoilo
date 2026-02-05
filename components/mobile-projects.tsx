"use client"

const mobileProjects = [
  {
    title: "Fintech Companion App",
    purpose: "Secure account insights and real-time financial alerts.",
    problem: "Users needed a fast, secure, and trustworthy mobile experience.",
    uxFlow: "Streamlined onboarding, biometric login, and card-based insights.",
    backend: "Node.js APIs, Firebase auth, and encrypted data streams.",
    storeReady: "App Store + Play Store compliance with analytics and crash monitoring.",
    visuals: ["/Fintech.png","/Mobile-new-2.png"],
  },
  {
    title: "Healthcare Booking App",
    purpose: "Simplify appointment booking for clinics and patients.",
    problem: "Manual scheduling led to no-shows and operational delays.",
    uxFlow: "Schedule-first flow with reminders, doctor profiles, and smart filters.",
    backend: "Laravel APIs, PostgreSQL, and role-based access controls.",
    storeReady: "Store-ready builds with privacy policies and accessibility checks.",
    visuals: ["/Doc-1.png", "/Doc-2.png"],
  },
]

export function MobileProjects() {
  return (
    <section id="mobile-projects" className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Mobile Apps</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Mobile Application Projects</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            Product-focused mobile apps with clear UX flows, reliable backends, and store-ready design systems.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="space-y-8">
          {mobileProjects.map((project, index) => (
            <div
              key={project.title}
              className="rounded-2xl border border-border/60 bg-card p-6 md:p-7 shadow-lg fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold">{project.title}</h3>
                  <p className="text-muted-foreground mt-3 text-sm md:text-base">{project.purpose}</p>

                  <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <p>
                      <span className="text-foreground font-semibold">User Problem:</span> {project.problem}
                    </p>
                    <p>
                      <span className="text-foreground font-semibold">UX Flow:</span> {project.uxFlow}
                    </p>
                    <p>
                      <span className="text-foreground font-semibold">Backend & API:</span> {project.backend}
                    </p>
                    <p>
                      <span className="text-foreground font-semibold">Store Ready:</span> {project.storeReady}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {project.visuals.map((visual, visualIndex) => (
                    <div key={`${project.title}-${visualIndex}`} className="rounded-xl overflow-hidden border border-border/60">
                      <img src={visual} alt={`${project.title} screen`} className="w-full h-52 object-cover" />
                    </div>
                  ))}
                  <div className="col-span-2 rounded-xl border border-border/60 bg-background/40 p-4">
                    <p className="text-xs uppercase tracking-widest text-primary">Visual Notes</p>
                    <p className="text-muted-foreground text-sm mt-2">
                      Mobile mockups, screen flows, and light/dark mode variants are presented based on the brand
                      system and user roles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
