export function Education() {
  const education = [
    {
      title: "Full Stack Web Development",
      institution: "Saylani IT Mass Training (SMIT)",
      year: "Completed 2020",
      description: "Comprehensive training in web and app development.",
    },
    {
      title: "Web & App Development Diploma",
      institution: "Aptech SFC",
      year: "Completed 2020",
      description: "Professional diploma in modern web technologies.",
    },
    {
      title: "Front-end Development Internship",
      institution: "U&H Pvt. Ltd",
      year: "6 Months",
      description: "Hands-on experience in production environment.",
    },
    {
      title: "Degree in Software Engineering (HDSE)",
      institution: "Government Degree Boys College",
      year: "2017 - 2020",
      description: "Foundation in computer science and software engineering.",
    },
  ]

  return (
    <section className="py-24 px-4 md:px-8 md:ml-48 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 slide-in-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Education</h2>
          <div className="h-1 w-16 bg-primary" />
        </div>

        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary to-transparent" />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="md:pl-24 fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                {/* Timeline circle - hidden on mobile */}
                <div className="hidden md:flex absolute left-0 top-2 w-16 h-16 bg-card border-2 border-primary rounded-full items-center justify-center">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>

                <div className="p-6 bg-background border border-border rounded-lg hover:border-primary transition-all duration-300">
                  <h3 className="text-lg font-bold text-foreground mb-1">{edu.title}</h3>
                  <p className="text-sm text-primary mb-2">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground mb-2">{edu.year}</p>
                  <p className="text-sm md:text-base text-muted-foreground">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
