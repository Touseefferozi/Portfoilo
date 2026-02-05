export function Experience() {
  const experiences = [
    {
      title: "Front-end Developer",
      company: "U&H Pvt. Ltd.",
      period: "2020 - Present",
      description:
        "Designed and maintained responsive user interfaces using HTML, CSS, and JavaScript. Built dynamic, user-friendly web interfaces meeting client requirements.",
      skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS"],
    },
    {
      title: "Full-Stack Developer",
      company: "Skysoft Tech",
      period: "2021 - 2023",
      description: "Specialized in responsive design implementation and optimization of dynamic web interfaces.",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Responsive Design" , "Next.js" , "Node.js" , "Express.js"],
    },
  ]

  return (
    <section id="experience" className="min-h-screen py-24 px-4 md:px-8 md:ml-48">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 slide-in-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Experience</h2>
          <div className="h-1 w-16 bg-primary" />
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="group relative fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="pl-6 p-6 bg-card border border-border rounded-lg hover:border-primary transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-foreground">{exp.title}</h3>
                    <p className="text-sm text-primary">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground mt-2 md:mt-0">{exp.period}</span>
                </div>

                <p className="text-muted-foreground mb-4 text-sm md:text-base">{exp.description}</p>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                      {skill}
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
