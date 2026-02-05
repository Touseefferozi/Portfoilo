"use client"

const personalProjects = [
  {
    title: "Lalqila Company Website",
    platform: "Direct Client",
    type: "Freelance Work (Pre-Company)",
    description: "Professional responsive website with modern design and optimized performance.",
    problem: "Client needed a professional online presence with fast loading times and mobile responsiveness.",
    solution: "Built a clean, modern website with optimized assets, responsive layouts, and clear navigation structure.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    image: "/company-website-responsive-design.jpg",
    url: "https://lalqila.com/karachi",
  },
  {
    title: "Riwayat Jewelry E-Commerce",
    platform: "Direct Client",
    type: "Freelance Work (Pre-Company)",
    description: "Luxury jewelry e-commerce platform with elegant design and smooth user experience.",
    problem: "Jewelry brand required an elegant online storefront that reflected their premium positioning.",
    solution: "Designed a sophisticated e-commerce experience with product galleries, smooth animations, and checkout flow.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    image: "/jewelry-ecommerce-website-elegant.jpg",
    url: "https://rawayat.com.pk",
  },
  {
    title: "German Pharma Solutions",
    platform: "Direct Client",
    type: "Freelance Work (Pre-Company)",
    description: "Corporate pharmaceutical website with comprehensive information architecture.",
    problem: "Pharmaceutical company needed a trustworthy corporate site with clear product information.",
    solution: "Created a professional layout with structured content sections, accessibility features, and compliance-ready design.",
    tech: ["HTML5", "CSS3", "JavaScript", "SEO Optimization"],
    image: "/pharmaceutical-company-website-professional.jpg",
    url: "https://shorturl.at/OF7Ad",
  },
  {
    title: "Restaurant Menu Website",
    platform: "Personal Project",
    type: "Personal Work (Pre-Company)",
    description: "Restaurant website with menu showcase and reservation system.",
    problem: "Experimented with food industry web design patterns and interactive menu displays.",
    solution: "Built a visually appealing restaurant site with menu categorization and contact forms.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "/restaurant-food-menu.png",
    url: null,
  },
]

export function PersonalPortfolio() {
  return (
    <section id="personal-portfolio" className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-card/10 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-muted-foreground text-xs md:text-sm font-semibold tracking-widest uppercase">
            Pre-Company Work
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Previous Personal Portfolio</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            Individual and freelance projects completed before establishing TheDevspark — showcasing early development
            experience and skill progression.
          </p>
          <div className="h-1 w-20 bg-muted-foreground/40 mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {personalProjects.map((project, index) => (
            <div
              key={project.title}
              className="rounded-2xl border border-border/40 bg-card/60 p-6 md:p-7 shadow-md hover:border-muted-foreground/50 transition-all duration-300 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Preview */}
              <div className="rounded-xl overflow-hidden border border-border/40 bg-background/30 mb-5">
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              </div>

              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-foreground">{project.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{project.platform}</p>
                </div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground bg-muted/40 px-3 py-1 rounded-full whitespace-nowrap">
                  {project.type}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4">{project.description}</p>

              {/* Problem & Solution */}
              <div className="space-y-2.5 text-sm text-muted-foreground mb-4">
                <p>
                  <span className="text-foreground font-semibold">Problem:</span> {project.problem}
                </p>
                <p>
                  <span className="text-foreground font-semibold">Solution:</span> {project.solution}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span key={tech} className="text-xs px-3 py-1 bg-muted/60 text-foreground rounded-full">
                    {tech}
                  </span>
                ))}
              </div>

              {/* View Link */}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>View Project</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Divider Note */}
        <div className="mt-10 text-center">
          <p className="text-xs text-muted-foreground italic">
            All projects above represent individual freelance work completed before TheDevspark was established.
          </p>
        </div>
      </div>
    </section>
  )
}
