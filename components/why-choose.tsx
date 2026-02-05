"use client"

const reasons = [
  {
    title: "Proven ROI",
    description: "Every project delivers measurable business outcomes: increased conversions, reduced costs, or improved user retention.",
  },
  {
    title: "Fast Time-to-Market",
    description: "Agile delivery that gets your product live quickly without compromising quality or reliability.",
  },
  {
    title: "Scalable Architecture",
    description: "Built to grow with your business—from MVP to enterprise scale without rearchitecting.",
  },
  {
    title: "Dedicated Partnership",
    description: "Ongoing support, maintenance, and optimization to ensure your product stays competitive.",
  },
  {
    title: "Security & Compliance",
    description: "Enterprise-grade security practices, data protection, and compliance standards by default.",
  },
]

export function WhyChoose() {
  return (
    <section id="why-choose" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Why TheDevspark</p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Why Choose TheDevspark</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            We build trust through real outcomes, transparent documentation, and long-term product thinking.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group rounded-2xl border border-border/40 bg-gradient-to-br from-card to-card/50 p-6 shadow-md hover:border-primary/60 hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 fade-in-up hover:translate-y-[-4px] backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 group-hover:border-primary/60 group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300 mb-4">
                <span className="text-lg">
                  {index === 0 ? "📈" : index === 1 ? "⚡" : index === 2 ? "🚀" : index === 3 ? "🤝" : "🔐"}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{reason.title}</h3>
              <p className="text-muted-foreground mt-3 text-sm md:text-base group-hover:text-foreground/80 transition-colors">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
