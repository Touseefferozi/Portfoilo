export function About() {
  return (
    <section id="about" className="min-h-screen py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Company Introduction</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">TheDevspark</h2>
          <p className="text-lg md:text-xl text-muted-foreground mt-3 max-w-3xl">
            Building modern web and mobile products that earn trust.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
          <div className="space-y-4 md:space-y-5 text-sm md:text-lg text-muted-foreground fade-in">
            <p>
              TheDevspark is a product-focused development studio crafting fast, secure, and scalable digital
              experiences for growing businesses and agencies.
            </p>
            <p>
              We deliver conversion-first marketing sites, SaaS dashboards, and mobile apps that feel premium while
              staying easy to maintain and extend.
            </p>
            <p>
              Our process blends UX strategy with engineering discipline, so every project ships with clean
              architecture, measurable performance gains, and clear documentation.
            </p>
            <p>
              Whether launching a new product or upgrading legacy systems, we build stable foundations that support
              scale, security, and continuous growth.
            </p>
            <p>
              We partner closely with teams to turn real business goals into reliable, production-ready software.
            </p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-lg">
            <h3 className="text-sm md:text-base font-semibold text-foreground mb-4">Core Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "Node.js",
                "Laravel",
                "Flutter",
                "React Native",
                "PostgreSQL",
                "Firebase",
                "AWS",
                "Docker",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs md:text-sm bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-xs md:text-sm text-muted-foreground">
              <div className="rounded-lg border border-border/60 bg-background/40 p-4">
                <p className="font-semibold text-foreground">Web Solutions</p>
                <p className="mt-2">Landing pages, SaaS platforms, admin panels, and custom web apps.</p>
              </div>
              <div className="rounded-lg border border-border/60 bg-background/40 p-4">
                <p className="font-semibold text-foreground">Mobile Solutions</p>
                <p className="mt-2">iOS & Android builds with reliable APIs and polished UX flows.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
