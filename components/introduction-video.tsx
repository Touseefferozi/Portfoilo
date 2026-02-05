"use client"

import { useState } from "react"

export function IntroductionVideo() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section id="introduction-video" className="py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">
            About Me
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-2">Introduction Video</h2>
          <p className="text-muted-foreground mt-3 max-w-3xl">
            Get to know me better through a quick personal introduction about my journey, expertise, and what drives my passion for building exceptional digital solutions.
          </p>
          <div className="h-1 w-20 bg-primary mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player Section */}
          <div className="lg:col-span-2 fade-in-up">
            <div className="relative w-full rounded-2xl overflow-hidden border border-border/60 bg-background shadow-2xl group">
              {/* Video Container */}
              <div className="relative w-full aspect-video bg-black flex items-center justify-center overflow-hidden">
                {/* Placeholder or Video */}
                <video
                  src="/Feb_02__1955_36s_202602022022_pzh4i.mp4"
                  controls
                  poster="/video-thumbnail.jpg"
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>

                {/* Play Button Overlay (fallback if no video) */}
                {!isPlaying && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center group-hover:bg-black/50 transition-colors duration-300">
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-xl"
                    >
                      <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>

              {/* Video Info Badge */}
              <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-4 py-2 rounded-full text-xs font-semibold z-10">
                📹 Personal Introduction
              </div>
            </div>

            {/* Video Description */}
            <div className="mt-6 p-6 rounded-2xl border border-border/60 bg-card/60">
              <h3 className="text-lg font-bold text-foreground mb-3">Video Overview</h3>
              <p className="text-muted-foreground">
                In this video, I share my professional journey, technical expertise, and the vision behind TheDevspark. Learn about my approach to building scalable, user-centric digital solutions and what makes our development process unique.
              </p>
            </div>
          </div>

          {/* Sidebar - Quick Stats */}
          <div className="fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="space-y-4">
              {/* Stat Card 1 */}
              <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-lg hover:border-primary/60 transition-all duration-300">
                <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Duration</p>
                <p className="text-2xl font-bold text-foreground">5 mins</p>
              </div>

              {/* Stat Card 2 */}
              <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-lg hover:border-primary/60 transition-all duration-300">
                <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Topics Covered</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>✓ Personal Journey</li>
                  <li>✓ Technical Expertise</li>
                  <li>✓ About me </li>
                  <li>✓ Development Approach</li>
                </ul>
              </div>

              {/* Stat Card 3 */}
            <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">
  Technical Expertise
</p>
<p className="text-sm text-muted-foreground leading-relaxed">
  <span className="text-primary font-semibold">Full-Stack Development</span>
  <br />
  Modern & Scalable Solutions
</p>


              {/* CTA Button */}
              <a
                href="#contact"
                className="block w-full rounded-2xl border border-primary bg-primary text-primary-foreground text-center py-3 font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
