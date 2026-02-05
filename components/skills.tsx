export function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "PHP", "Laravel", "Python", "REST APIs"],
    },
    {
      category: "Database",
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase", "Redis", "SQLite"],
    },
    {
      category: "Tools & Platforms",
      skills: ["Git", "Docker", "AWS", "Figma", "Postman", "VS Code"],
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Our Stack</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Technology That Scales</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            We build with industry-leading technologies trusted by Fortune 500 companies and startup unicorns. Each tool is chosen for performance, reliability, and long-term maintainability.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border/60 bg-card p-6 md:p-7 shadow-lg hover:border-primary/60 transition-all duration-300 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-lg md:text-xl font-bold text-primary mb-4">{cat.category}</h3>
              <div className="space-y-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    className="p-3 bg-background/50 border border-border/40 rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group cursor-pointer"
                  >
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {skill}
                    </p>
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
