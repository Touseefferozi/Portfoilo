"use client"

import type React from "react"

import { useState } from "react"
import { Mail, MapPin, Phone, Linkedin, Send } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const contactMethods = [
    {
      icon: Phone,
      label: "Phone",
      value: "+92 3453360450",
      href: "tel:+923453360450",
    },
    {
      icon: Mail,
      label: "Email",
      value: "touseefbashir919@gmail.com",
      href: "mailto:touseefbashir919@gmail.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Karachi, Pakistan",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/touseef-ferozi",
      href: "https://www.linkedin.com/in/touseef-ferozi-19552b289",
    },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage("Please fill in all fields")
      setSubmitStatus("error")
      return
    }

    setIsLoading(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus("success")
        setStatusMessage("Message sent successfully! I'll get back to you soon.")
        setFormData({ name: "", email: "", message: "" })
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
        setStatusMessage(data.error || "Failed to send message. Please try again or contact me directly.")
      }
    } catch (error) {
      setSubmitStatus("error")
      setStatusMessage("Something went wrong. Please try again.")
      console.error("Submit error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="min-h-screen py-16 md:py-24 px-4 sm:px-6 md:px-8 flex items-center">
      <div className="max-w-3xl mx-auto w-full">
        <div className="mb-12 slide-in-left">
          <p className="text-primary text-xs md:text-sm font-semibold tracking-widest uppercase">Let's Connect</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">Ready to Build Your Next Project?</h2>
          <div className="h-1 w-16 bg-primary mt-6" />
        </div>

        <p className="text-base sm:text-lg md:text-lg text-muted-foreground mb-12 leading-relaxed">
          Whether you're planning a new web platform, launching a mobile app, or scaling an existing product, we're here to partner with you. Reach out with your project details, and let's explore how we can deliver measurable business outcomes.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <a
                key={index}
                href={method.href}
                target={method.href?.startsWith("http") ? "_blank" : undefined}
                rel={method.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                className="p-4 md:p-6 bg-gradient-to-br from-card to-card/50 border border-border/40 rounded-lg hover:border-primary/60 hover:shadow-lg hover:shadow-primary/15 transition-all duration-300 group cursor-pointer fade-in hover:translate-y-[-2px] backdrop-blur-sm"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon className="w-5 md:w-6 h-5 md:h-6 text-primary mb-3 group-hover:scale-125 group-hover:text-accent transition-all duration-300" />
                <p className="text-xs md:text-sm text-muted-foreground mb-1 group-hover:text-primary transition-colors">{method.label}</p>
                <p className="text-sm md:text-base font-medium group-hover:text-primary transition-colors">
                  {method.value}
                </p>
              </a>
            )
          })}
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-2xl p-6 md:p-8 fade-in-up shadow-lg hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 backdrop-blur-sm"
        >
          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">Start Your Project</h3>
          <p className="text-muted-foreground mb-6 text-sm md:text-base">
            Tell us about your goals, timeline, and vision. We'll review your requirements and respond within 24 hours with a tailored approach.
          </p>

          <div className="space-y-4 mb-6">
            <div>
              <label htmlFor="name" className="block text-xs md:text-sm font-medium mb-2 text-foreground">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your name"
                className="w-full px-3 md:px-4 py-2.5 bg-background border border-border/60 rounded-lg text-sm md:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:shadow-lg focus:shadow-primary/20 transition-all duration-300"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs md:text-sm font-medium mb-2 text-foreground">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                className="w-full px-3 md:px-4 py-2.5 bg-background border border-border/60 rounded-lg text-sm md:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:shadow-lg focus:shadow-primary/20 transition-all duration-300"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs md:text-sm font-medium mb-2 text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me about your project or opportunity..."
                rows={5}
                className="w-full px-3 md:px-4 py-2.5 bg-background border border-border/60 rounded-lg text-sm md:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:shadow-lg focus:shadow-primary/20 transition-all duration-300 resize-none"
                required
              />
            </div>
          </div>

          {submitStatus === "success" && (
            <div className="mb-4 p-3 md:p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-500 text-xs md:text-sm fade-in">
              {statusMessage}
            </div>
          )}
          {submitStatus === "error" && (
            <div className="mb-4 p-3 md:p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-xs md:text-sm fade-in">
              {statusMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-6 md:px-8 py-3 md:py-3.5 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-lg font-semibold text-sm md:text-base hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                <span className="relative">Sending...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 relative" />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}
