import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    // Validate inputs
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "onboarding@resend.dev",
        to: "touseefbashir919@gmail.com",
        reply_to: email,
        subject: `New Message from ${name} - Portfolio Contact`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #00d4ff;">New Contact Form Submission</h2>
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 10px 0;"><strong>From:</strong> ${name}</p>
              <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p style="margin: 10px 0;"><strong>Message:</strong></p>
              <p style="margin: 10px 0; white-space: pre-wrap;">${message.replace(/\n/g, "<br>")}</p>
            </div>
            <p style="color: #666; font-size: 12px; margin-top: 20px;">This message was sent from your portfolio contact form.</p>
          </div>
        `,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("[v0] Resend API error:", errorData)
      return NextResponse.json(
        { error: "Failed to send email. Please try again or contact directly." },
        { status: response.status },
      )
    }

    const result = await response.json()
    console.log("[v0] Email sent successfully:", result)

    return NextResponse.json(
      { success: true, message: "Email sent successfully! I'll get back to you soon." },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Email error:", error)
    return NextResponse.json({ error: "Failed to send email. Please try again or contact directly." }, { status: 500 })
  }
}
