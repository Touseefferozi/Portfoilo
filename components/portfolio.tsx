"use client"

export function Portfolio() {
  return (
    <section id="portfolio" className="min-h-screen py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Portfolio</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">TheDevspark Work</h2>
          <p className="text-muted-foreground max-w-3xl">
            Web and mobile projects presented in clear categories with real outcomes and production-ready visuals.
          </p>
          <div className="h-1 w-20 bg-primary rounded-full mt-6" />
        </div>High-Performing Web Projects


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-7 shadow-lg">
            <h3 className="text-lg md:text-xl font-semibold">Web Projects</h3>
            <p className="text-muted-foreground mt-2">
High-performance web solutions for modern gyms and fitness brands, built for speed, engagement, and seamless user experience.     </p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <img
                src="/FitTrack.png"
                alt="Web project preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
              <img
                src="/Fittrack-3.png"
                alt="Dashboard preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
              <img
                src="/Fittrack-2.png"
                alt="SaaS preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
              <img
                src="/Fittrack-4.png  "
                alt="Admin preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-7 shadow-lg">
            <h3 className="text-lg md:text-xl font-semibold">Mobile Projects</h3>
            <p className="text-muted-foreground mt-2">
              App experiences designed for clean UX flows, secure APIs, and app-store readiness.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <img
                src="/ChatGPT Image Feb 4, 2026, 05_19_19 PM.png"
                alt="Mobile UI preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
              <img
                src="/original-92cdd7882ffaeff1a89588576aa7bd68.webp"
                alt="Mobile flow preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
              <img
                src="/original-d4ebfe29511382a387dd3cd90c76eb87.webp"
                alt="Dark mode preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
              <img
                src="/original-dc7908255b6ba73b6bbb68f531dab395.webp"
                alt="Light mode preview"
                className="w-full h-36 object-cover rounded-lg border border-border/60"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
