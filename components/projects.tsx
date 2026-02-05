export function Projects() {
  const projectGroups = [
    {
      platform: "Fiverr Clients",
      projects: [
        {
          title: "Luxury Jewelry Storefront",
          industry: "E-commerce / Retail",
          tech: ["Next.js", "Tailwind", "Stripe", "Cloudinary"],
          problem: "Low conversion and slow product pages on mobile devices.",
          solution: "Rebuilt UI with optimized images, modular product cards, and streamlined checkout flow.",
          result: "Improved mobile performance and clearer purchase path across devices.",
        },
        {
          title: "Medical Practice Lead Site",
          industry: "Healthcare",
          tech: ["React", "Node.js", "PostgreSQL"],
          problem: "Legacy site lacked booking clarity and SEO visibility.",
          solution: "Designed new conversion-focused layout with schema SEO and fast booking form.",
          result: "Higher inquiry quality and better search visibility within weeks.",
        },
      ],
    },
    {
      platform: "Upwork Clients",
      projects: [
        {
          title: "SaaS Analytics Dashboard",
          industry: "B2B SaaS",
          tech: ["Next.js", "Node.js", "Chart.js", "Redis"],
          problem: "Users struggled to understand metrics and churn drivers.",
          solution: "Introduced tiered dashboards, role-based access, and clearer KPI narratives.",
          result: "Reduced support tickets and improved retention reporting.",
        },
        {
          title: "Logistics Admin Panel",
          industry: "Logistics",
          tech: ["Laravel", "Vue", "MySQL"],
          problem: "Manual shipment tracking caused delays and data errors.",
          solution: "Automated tracking workflows with audit trails and centralized status updates.",
          result: "Faster dispatch cycles and improved data reliability.",
        },
      ],
    },
    {
      platform: " Direct Clients",
      projects: [
        {
          title: "Enterprise Services Website",
          industry: "Professional Services",
          tech: ["Next.js", "Framer Motion", "Sanity"],
          problem: "Brand positioning felt outdated and inconsistent across pages.",
          solution: "Repositioned messaging, refreshed UI system, and added modular CMS sections.",
          result: "Stronger brand perception and faster content updates.",
        },
        {
          title: "Fintech Mobile Companion",
          industry: "Fintech",
          tech: ["Flutter", "Node.js", "Firebase"],
          problem: "Customers needed a secure companion app for account insights.",
          solution: "Built biometric-ready flows, real-time alerts, and encrypted API layer.",
          result: "Launched app-store ready experience with enterprise-grade security.",
        },
      ],
    },
  ]

  return (
    <section id="projects" className="min-h-screen py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">
            Client Projects
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Multi-Platform Proof</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            Real client work across Fiverr, Upwork, and direct partnerships — structured for clarity and trust.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="space-y-10">
          {projectGroups.map((group, groupIndex) => (
            <div key={group.platform} className="space-y-6">
              <h3 className="text-xl md:text-2xl font-semibold text-foreground">
                {group.platform}
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {group.projects.map((project, index) => (
                  <div
                    key={`${project.title}-${index}`}
                    className="rounded-2xl border border-border/40 bg-gradient-to-br from-card to-card/50 p-6 md:p-7 shadow-md hover:border-primary/60 hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 fade-in-up hover:translate-y-[-4px] backdrop-blur-sm group"
                    style={{ animationDelay: `${(groupIndex + index) * 0.1}s` }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-lg md:text-xl font-bold text-foreground">{project.title}</h4>
                        <p className="text-xs md:text-sm text-muted-foreground mt-1">{project.industry}</p>
                      </div>
                      <span className="text-xs uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {group.platform}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="text-xs px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 text-foreground rounded-full border border-primary/20 hover:border-primary/50 hover:shadow-md transition-all duration-300">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 space-y-3 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
                      <p>
                        <span className="text-foreground font-semibold">Problem:</span> {project.problem}
                      </p>
                      <p>
                        <span className="text-foreground font-semibold">Solution:</span> {project.solution}
                      </p>
                      <p>
                        <span className="text-foreground font-semibold">Result:</span> {project.result}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
