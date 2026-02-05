"use client"

const webProjects = [
  {
    title: "Conversion-First Landing Pages",
    type: "Landing Pages",
    stack: ["Next.js", "Tailwind", "Vercel"],
    description:
      "High-impact landing pages engineered for fast loading, clear messaging, and measurable conversions.",
    architecture: "Component-based layout with reusable CTA blocks and analytics-ready tracking.",
    improvements: ["Performance tuning", "SEO-ready metadata", "Core Web Vitals"],
    image: "/company-website-responsive-design.jpg",
  },
  {
    title: "SaaS Growth Dashboard",
    type: "SaaS Dashboard",
    stack: ["React", "Node.js", "PostgreSQL"],
    description: "Data-rich dashboards that simplify insights and improve product adoption.",
    architecture: "Role-based access, modular widgets, and server-side data pipelines.",
    improvements: ["Caching layers", "Secure API access", "Usage analytics"],
    image: "/react-dashboard-admin-panel.jpg",
  },
  {
    title: "Operations Admin Panel",
    type: "Admin Panel",
    stack: ["Laravel", "Vue", "MySQL"],
    description: "Custom admin panels that reduce manual work and keep teams aligned.",
    architecture: "Workflow automation with audit logs and permission layers.",
    improvements: ["Security hardening", "Faster workflows", "Scalable modules"],
    image: "/social-media-management-dashboard.jpg",
  },
  {
    title: "Custom Web Platforms",
    type: "Custom Web Apps",
    stack: ["Next.js", "Node.js", "Redis"],
    description: "Bespoke web apps designed for long-term scale and rapid feature delivery.",
    architecture: "Modular services, API-first architecture, and automated deployments.",
    improvements: ["Speed optimization", "Monitoring", "SEO + accessibility"],
    image: "/elearning-platform-education-website.jpg",
  },
]

export function WebProjects() {
  return (
    <section id="web-projects" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Web Development</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">High-Performing Web Projects</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            Landing pages, SaaS dashboards, admin panels, and custom web apps built for speed, security, and SEO.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {webProjects.map((project, index) => (
            <div
              key={project.title}
              className="rounded-2xl border border-border/60 bg-card p-6 md:p-7 shadow-lg hover:border-primary/60 transition-all duration-300 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="rounded-xl overflow-hidden border border-border/60 bg-background/40">
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-primary">{project.type}</p>
                  <h3 className="text-lg md:text-xl font-bold mt-2">{project.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 justify-end">
                  {project.stack.map((stackItem) => (
                    <span
                      key={stackItem}
                      className="text-xs px-2.5 py-1 rounded-full bg-secondary/60 text-foreground"
                    >
                      {stackItem}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-muted-foreground mt-4 text-sm md:text-base">{project.description}</p>

              <div className="mt-4 text-sm text-muted-foreground">
                <p>
                  <span className="text-foreground font-semibold">Architecture:</span> {project.architecture}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.improvements.map((item) => (
                    <span key={item} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
