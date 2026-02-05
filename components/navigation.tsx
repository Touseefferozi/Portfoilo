"use client"

import { useState } from "react"
import { Menu, X, Linkedin, Mail } from "lucide-react"

export function Navigation() {
  const [activeSection, setActiveSection] = useState("company")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { id: "company", label: "COMPANY" },
    { id: "introduction-video", label: "VIDEO" },
    { id: "portfolio", label: "PORTFOLIO" },
    { id: "web-projects", label: "WEB" },
    { id: "mobile-projects", label: "MOBILE" },
    { id: "projects", label: "CLIENTS" },
    { id: "why-choose", label: "WHY US" },
    { id: "certifications", label: "CERTIFICATIONS" },
    { id: "contact", label: "CONTACT" },
  ]

  const handleNavClick = (id: string) => {
    setActiveSection(id)
    setIsMenuOpen(false)
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <nav className="hidden md:fixed md:left-0 md:top-0 md:z-50 md:h-screen md:w-56 md:border-r md:border-border md:bg-gradient-to-b md:from-card md:to-background md:overflow-y-auto md:flex md:flex-col">
        {/* Logo Section */}
        <div className="sticky top-0 backdrop-blur-md bg-card/80 border-b border-border/50 md:p-8 md:pt-10">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TheDevspark
            </h1>
            <p className="text-sm font-medium text-primary">Web + Mobile Studio</p>
            <p className="text-xs text-muted-foreground">Product UX • Secure Engineering • Scale</p>
          </div>
        </div>

        {/* Navigation Links */}
        <ul className="flex-1 md:p-8 md:space-y-1">
          {navItems.map((item, index) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className={`group relative w-full text-left px-4 py-3 rounded-lg transition-all duration-300 text-sm font-semibold ${
                  activeSection === item.id
                    ? "bg-primary/10 text-primary shadow-lg shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-accent rounded-r-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="ml-3">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Social Links & Contact */}
        <div className="md:p-8 md:border-t md:border-border/50 space-y-6">
          {/* Social Icons */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Connect</p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/touseef-ferozi-19552b289"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-background hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:touseefbashir919@gmail.com"
                className="p-2.5 rounded-lg bg-background hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex-1">
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TheDevspark
            </h1>
            <p className="text-xs text-muted-foreground">Web + Mobile Studio</p>
          </div>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2.5 hover:bg-background rounded-lg transition-all duration-300 text-primary"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-card border-b border-border/50 animate-in fade-in slide-in-from-top-2">
            <ul className="space-y-1 p-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg font-medium text-sm transition-all duration-300 ${
                      activeSection === item.id
                        ? "bg-primary/10 text-primary shadow-lg shadow-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-background"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Social & Contact */}
            <div className="border-t border-border/50 p-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Connect</p>
                <div className="flex gap-2">
                  <a
                    href="https://www.linkedin.com/in/touseef-ferozi-19552b289"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 p-2 rounded-lg bg-background hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 text-xs font-medium"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href="mailto:touseefbashir919@gmail.com"
                    className="flex-1 p-2 rounded-lg bg-background hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 text-xs font-medium"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
