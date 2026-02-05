"use client"

const certifications = [
  {
    title: "Front-End Development Fundamentals",
    organization: "Saylani IT Mass Training",
    date: "2023",
    category: "Training & Certification",
    description: "Comprehensive training in modern web development fundamentals including HTML5, CSS3, JavaScript, and responsive design principles.",
    skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    image: "🎓",
    certificateImage: "/Saylani.jpg",
  },
  {
    title: "JavaScript Essentials 1",
organization: "Cisco Networking Academy & OpenEDG JS Institute",
date: "March 2025",
category: "Professional Certificate",
description: "Successfully completed the JavaScript Essentials 1 course, gaining a strong foundation in core JavaScript concepts including syntax, data types, variables, operators, control flow, functions, and basic program execution and debugging.",
skills: [
  "JavaScript Fundamentals",
  "Programming Logic",
  "Problem Solving",
  "Control Flow",
  "Functions & Data Types"
],
image: "📜",
certificateImage: "/Cisco.jpg"

  },
  {
   title: "Machine Learning",
organization: "UniAthena in partnership with Cambridge International Qualifications, UK",
date: "July 2025",
category: "Professional Certificate",
description: "Successfully completed the Basics in Machine Learning course, covering foundational concepts of machine learning, data-driven decision making, and an introduction to intelligent systems. The program was developed and delivered by UniAthena in partnership with Cambridge International Qualifications, UK.",
skills: [
  "Machine Learning Fundamentals",
  "Data Analysis Basics",
  "AI Concepts",
  "Analytical Thinking",
  "Problem Solving"
],
image: "🤖",
certificateImage: "/Unin.jpg"
  },
  {
   title: "Software Development",
organization: "U&H Systems Pvt. Ltd.",
date: "July 2023 – September 2023",
category: "Professional Experience",
description: "Successfully completed a three-month internship program in Software Development at U&H Systems Pvt. Ltd. Worked on practical software development tasks, gaining hands-on experience in frontend and backend development, problem-solving, and professional development workflows.",
skills: [
  "Software Development",
  "Frontend Development",
  "Backend Basics",
  "Database Fundamentals",
  "Problem Solving"
],
image: "💼",
certificateImage: "/U&H.jpg"

  },
  {
    
  title: "Front End Development Virtual",
  organization: "DevelopersHub Corporation",
  date: "May 2025 – June 2025",
  category: "Internship Experience",
  description: "Successfully completed a six-week virtual internship in Front End Development with exceptional performance. Gained hands-on experience in building responsive user interfaces and working on real-world frontend tasks.",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "Front End Development",
    "Responsive Design"
  ],
  image: "🏆",
  certificateImage: "/DevelopersHub.jpg"
}



]

const stats = [
  { label: "Training Programs", value: "3+" },
  { label: "Professional Certifications", value: "2+" },
  { label: "Years of Experience", value: "4+" },
  { label: "Companies", value: "3+" },
]

export function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">
            Qualifications
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Certifications & Training</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            Professional certifications and continuous learning from industry-leading training organizations and companies.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 p-5 text-center fade-in-up hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{stat.value}</p>
              <p className="text-xs md:text-sm text-muted-foreground mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
            
        {/* Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className="rounded-2xl border border-border/40 bg-gradient-to-br from-card to-card/50 p-6 md:p-7 shadow-md hover:border-primary/60 hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 fade-in-up group cursor-pointer hover:translate-y-[-4px] backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Certificate Image */}
              <a
                href={cert.certificateImage}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl overflow-hidden border border-border/40 bg-gradient-to-br from-background/40 to-background/20 mb-5 h-48 relative group/img hover:border-primary/60 transition-all duration-300"
              >
                <img
                  src={cert.certificateImage}
                  alt={`${cert.title} certificate`}
                  className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 bg-black/20 backdrop-blur-sm">
                  <span className="text-white font-semibold text-sm">Click to view full certificate →</span>
                </div>
              </a>

              {/* Header with Icon */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="text-3xl md:text-4xl">{cert.image}</div>
                <span className="text-xs uppercase tracking-wider text-primary bg-gradient-to-r from-primary/20 to-accent/20 px-3 py-1 rounded-full whitespace-nowrap border border-primary/30 hover:border-primary/60 transition-all">
                  {cert.category}
                </span>
              </div>

              {/* Title & Organization */}
              <h3 className="text-lg md:text-xl font-bold text-foreground group-hover:text-primary transition-colors">{cert.title}</h3>
              <p className="text-sm text-primary font-semibold mt-1">{cert.organization}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{cert.date}</p>

              {/* Description */}
              <p className="text-sm text-muted-foreground mt-4 group-hover:text-foreground/80 transition-colors">{cert.description}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mt-4">
                {cert.skills.map((skill) => (
                  <span key={skill} className="text-xs px-3 py-1 bg-gradient-to-r from-primary/10 to-accent/10 text-foreground rounded-full border border-primary/20 hover:border-primary/50 hover:shadow-md transition-all duration-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-muted-foreground">
            Continuously learning and staying updated with latest technologies and industry best practices.
          </p>
        </div>
      </div>
    </section>
  )
}
