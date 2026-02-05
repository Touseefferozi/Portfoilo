"use client"

const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "Material-UI",
  "Laravel",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
]

const highlights = [
  {
    title: "Secure Architecture",
    description: "Hardened APIs, role-based access, and secure deployments by default.",
  },
  {
    title: "Scalable Delivery",
    description: "Modular systems that stay fast as traffic and features grow.",
  },
  {
    title: "Conversion Focus",
    description: "UX-driven layouts optimized for real client outcomes.",
  },
]

const websiteShowcase = {
  overview:
    "TheDevspark is the flagship digital presence for the agency, designed to convey trust, clarity, and premium craftsmanship.",
  goal:
    "Position the brand as a product partner while showcasing high-impact web and mobile work with proof-driven storytelling.",
  approach:
    "A bold hero, clear service segmentation, and a clean layout that gives visuals room to speak.",
  performance:
    "Optimized images, accessible typography, and a scalable component system to keep the site lightning fast.",
}

export function CompanyShowcase() {
  return (
    <section id="company" className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-card/20 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">TheDevspark</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Company Introduction</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            A trusted digital partner for web and mobile teams that demand quality, speed, and reliable delivery.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="rounded-2xl border border-border/40 bg-gradient-to-br from-card to-card/50 p-6 md:p-8 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 backdrop-blur-sm">
              <h3 className="text-lg md:text-xl font-semibold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">What we build</h3>
              <div className="mt-4 space-y-3 text-muted-foreground text-sm md:text-base leading-relaxed">
                <p className="hover:text-foreground/80 transition-colors">Conversion-driven websites and mobile apps that feel premium and perform fast.</p>
                <p className="hover:text-foreground/80 transition-colors">Scalable SaaS platforms and admin panels built with clean, maintainable architecture.</p>
                <p className="hover:text-foreground/80 transition-colors">Security-first engineering with role-based access, hardened APIs, and safe deployments.</p>
                <p className="hover:text-foreground/80 transition-colors">UX strategy focused on clarity, trust, and measurable business outcomes.</p>
                <p className="hover:text-foreground/80 transition-colors">Documentation and handoff designed for long-term teams and easy iteration.</p>
                <p className="hover:text-foreground/80 transition-colors">Delivery that supports product growth, not just launch day.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {techStack.map((tech, index) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full text-xs md:text-sm bg-gradient-to-r from-primary/10 to-accent/10 text-primary border border-primary/30 hover:border-primary/60 hover:shadow-md hover:shadow-primary/20 transition-all duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((item, idx) => (
                <div key={item.title} className="rounded-2xl border border-border/40 bg-gradient-to-br from-card/60 to-card/30 p-5 hover:border-primary/60 hover:bg-gradient-to-br hover:from-primary/10 hover:to-card/30 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 backdrop-blur-sm group">
                  <h4 className="text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors">{item.title}</h4>
                  <p className="text-xs md:text-sm text-muted-foreground mt-2">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <p className="text-xs md:text-sm text-primary uppercase tracking-widest">Live preview</p>
              <h3 className="text-lg md:text-xl font-semibold mt-2">TheDevspark Website</h3>
              <p className="text-muted-foreground mt-2">
                Desktop + mobile mockups with a clean background and strong headline focus.
              </p>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <a href="https://www.thedevspark.com" target="_blank" rel="noopener noreferrer" className="rounded-xl overflow-hidden border border-border/60 bg-background/40 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer group">
                  <img
                    src="/Screenshot Devsapek.png"
                    alt="TheDevspark homepage preview"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </a>
                <a href="https://www.thedevspark.com" target="_blank" rel="noopener noreferrer" className="rounded-xl overflow-hidden border border-border/60 bg-background/40 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer group">
                  <img
                    src="/Screenshot-1.png"
                    alt="TheDevspark mobile preview"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-6">
            <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Website Showcase</p>
            <h3 className="text-2xl md:text-4xl font-bold mt-2">TheDevspark Website Case Study</h3>
            <div className="h-1 w-20 bg-primary mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-7 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-primary">Overview</p>
                <p className="text-muted-foreground mt-2">{websiteShowcase.overview}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-primary">Project Goal</p>
                <p className="text-muted-foreground mt-2">{websiteShowcase.goal}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-primary">Design Approach</p>
                <p className="text-muted-foreground mt-2">{websiteShowcase.approach}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-primary">Performance & Optimization</p>
                <p className="text-muted-foreground mt-2">{websiteShowcase.performance}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-border/60 bg-background/40">
                <img
                  src="/company-website-responsive-design.jpg"
                  alt="TheDevspark homepage"
                  className="w-full h-44 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-border/60 bg-background/40">
                <img
                  src="/react-dashboard-admin-panel.jpg"
                  alt="TheDevspark dashboard"
                  className="w-full h-44 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-border/60 bg-background/40">
                <img
                  src="/pharmaceutical-company-website-professional.jpg"
                  alt="TheDevspark inner page"
                  className="w-full h-44 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-border/60 bg-background/40">
                <img
                  src="/mobile-app-interface-design-ios.jpg"
                  alt="TheDevspark mobile view"
                  className="w-full h-44 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
