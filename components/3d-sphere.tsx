"use client"

import { useEffect, useRef } from "react"

export function Sphere3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let rotation = 0

    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (container) {
        canvas.width = container.clientWidth
        canvas.height = container.clientHeight
      }
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const drawSphere = () => {
      const width = canvas.width
      const height = canvas.height
      const centerX = width / 2
      const centerY = height / 2
      const radius = Math.min(width, height) / 3

      ctx.fillStyle = "rgba(8, 8, 8, 1)"
      ctx.fillRect(0, 0, width, height)

      // Draw rotating 3D-like sphere with gradient
      rotation += 0.01

      // Draw sphere with rotating rings
      const gradient = ctx.createRadialGradient(centerX - 30, centerY - 30, 0, centerX, centerY, radius)
      gradient.addColorStop(0, "rgba(101, 204, 255, 0.8)")
      gradient.addColorStop(0.5, "rgba(101, 204, 255, 0.3)")
      gradient.addColorStop(1, "rgba(101, 204, 255, 0.1)")

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
      ctx.fill()

      // Draw rotating lines for 3D effect
      ctx.strokeStyle = "rgba(101, 204, 255, 0.5)"
      ctx.lineWidth = 2

      for (let i = 0; i < 4; i++) {
        const angle = (rotation + (i * Math.PI) / 2) % (Math.PI * 2)
        const x1 = centerX + Math.cos(angle) * radius
        const y1 = centerY + Math.sin(angle) * radius * 0.3
        const x2 = centerX - Math.cos(angle) * radius
        const y2 = centerY - Math.sin(angle) * radius * 0.3

        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }

      // Draw rotating points on sphere
      ctx.fillStyle = "rgba(101, 204, 255, 0.8)"
      for (let i = 0; i < 12; i++) {
        const angle = (rotation + (i * Math.PI) / 6) % (Math.PI * 2)
        const x = centerX + Math.cos(angle) * radius * 0.8
        const y = centerY + Math.sin(angle) * radius * 0.4
        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fill()
      }

      animationId = requestAnimationFrame(drawSphere)
    }

    drawSphere()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return <canvas ref={canvasRef} className="w-full h-full" />
}
