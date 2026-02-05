"use client"

import { Sphere3D } from "./3d-sphere"

export function Hero() {
  const handleScroll = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card/30 to-primary/5 overflow-hidden">
      {/* Desktop 3D Animation */}
      <div className="absolute inset-0 opacity-40 hidden md:block">
        <Sphere3D />
      </div>

      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02] hidden md:block"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Left Side - Professional Profile Image */}
          <div className="order-2 lg:order-1 flex items-center justify-center lg:justify-start">
            <a
              href="https://www.thedevspark.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full max-w-md lg:max-w-lg group cursor-pointer"
            >
              <div className="relative">
                {/* Animated Border */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-3xl blur opacity-60 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
                
                {/* Image Box */}
                <div className="relative rounded-3xl overflow-hidden bg-card border border-border/60 shadow-2xl group-hover:shadow-2xl group-hover:shadow-primary/50 transition-all duration-300">
                  <img
                    src="/personalpic.png"
                    alt="Toseef Ferozi - Full-Stack Developer & Founder"
                    className="w-full h-auto object-cover aspect-square md:aspect-auto group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40" />
                  
                  {/* Hover Overlay with Introduction */}
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <div className="text-center">
                      <p className="text-white font-bold text-lg mb-2">Toseef Ferozi</p>
                      <p className="text-white/90 text-sm leading-relaxed">Full-Stack Developer & Founder of TheDevspark</p>
                      <p className="text-white/80 text-xs mt-3">Building high-performance web & mobile solutions for ambitious businesses</p>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-full p-4 shadow-xl border border-primary/50 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-center">
                    <p className="text-2xl font-bold">45+</p>
                    <p className="text-xs font-semibold">Projects</p>
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* Right Side - Professional Introduction */}
          <div className="order-1 lg:order-2 text-center lg:text-left fade-in-up space-y-6">
            
            {/* Badge */}
            <div className="inline-block rounded-full border border-primary/40 bg-gradient-to-r from-primary/10 to-accent/10 px-5 py-2.5 text-xs md:text-sm text-primary font-semibold tracking-wide scale-in backdrop-blur-sm hover:border-primary/60 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
              Web & Mobile Solutions • Enterprise Scale • Proven Results
            </div>

            {/* Main Heading */}
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              We Build Digital Products That{" "}
              <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                Drive Your Business Forward
              </span>
            </h1>

            {/* Subheading */}
            <h2
              className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground/90 fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              Trusted by <span className="text-primary font-bold">45+ Clients</span> for Web & Mobile Excellence
            </h2>

            {/* Description */}
            <p
              className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              From startup MVPs to enterprise platforms, we deliver conversion-focused websites and scalable mobile apps that solve real business problems and accelerate growth.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start fade-in-up pt-4"
              style={{ animationDelay: "0.7s" }}
            >
              <button
                onClick={() => handleScroll("company")}
                className="px-7 md:px-9 py-3.5 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/25 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <span className="relative">Explore TheDevspark</span>
              </button>
              <button
                onClick={() => handleScroll("projects")}
                className="px-7 md:px-9 py-3.5 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:scale-105 active:scale-95 backdrop-blur-sm"
              >
                View Projects
              </button>
            </div>

            {/* Quick Stats */}
            <div
              className="grid grid-cols-3 gap-4 md:gap-6 pt-8 fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="text-center lg:text-left p-3 md:p-4 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 backdrop-blur-sm">
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">50+</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Projects Delivered</p>
              </div>
              <div className="text-center lg:text-left p-3 md:p-4 rounded-lg border border-accent/20 bg-accent/5 hover:bg-accent/10 hover:border-accent/40 transition-all duration-300 backdrop-blur-sm">
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">2+</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Years Experience</p>
              </div>
              <div className="text-center lg:text-left p-3 md:p-4 rounded-lg border border-primary/20 bg-primary/5 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 backdrop-blur-sm">
                <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">100%</p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
