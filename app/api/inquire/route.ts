import { NextRequest, NextResponse } from 'next/server'

// TODO: Wire up Resend for real email delivery.
// See: https://resend.com/docs/send-with-nextjs
// 1. npm install resend
// 2. Add RESEND_API_KEY to .env.local
// 3. Replace the console.log below with:
//    const resend = new Resend(process.env.RESEND_API_KEY)
//    await resend.emails.send({ from: '...', to: 'admissions@fremont.ousd.org', ... })

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const required = ['name', 'email', 'message']
    for (const field of required) {
      if (!body[field] || typeof body[field] !== 'string' || !body[field].trim()) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        )
      }
    }

    // Stub: log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[inquiry form submission]', {
        name: body.name,
        email: body.email,
        relationship: body.relationship,
        phone: body.phone,
        message: body.message,
        language: body.language,
        submittedAt: new Date().toISOString(),
      })
    }

    return NextResponse.json({ ok: true }, { status: 200 })
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
