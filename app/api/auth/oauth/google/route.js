import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req) {
  try {
    const { token } = await req.json()
    if (!token) {
      return NextResponse.json({ error: "Token required" }, { status: 400 })
    }

    // Verify Google token (in production, verify with Google's API)
    // For demo, we'll parse the token payload
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString())

    const { email, name, sub: googleId } = payload
    if (!email || !googleId) {
      return NextResponse.json({ error: "Invalid token" }, { status: 400 })
    }

    // Check if user exists with this OAuth ID
    let user = await sql`
      SELECT id, name, email FROM users 
      WHERE oauth_provider = 'google' AND oauth_id = ${googleId}
      LIMIT 1
    `

    if (user.length === 0) {
      // Check if email exists
      const existing = await sql`
        SELECT id FROM users WHERE email = ${email} LIMIT 1
      `

      if (existing.length > 0) {
        // Link OAuth to existing account
        await sql`
          UPDATE users 
          SET oauth_provider = 'google', oauth_id = ${googleId}, is_oauth_user = true
          WHERE email = ${email}
        `
        user = await sql`SELECT id, name, email FROM users WHERE email = ${email} LIMIT 1`
      } else {
        // Create new user
        const userId = crypto.randomUUID()
        await sql`
          INSERT INTO users (id, name, email, oauth_provider, oauth_id, is_oauth_user, password_hash)
          VALUES (${userId}, ${name}, ${email}, 'google', ${googleId}, true, '')
        `
        user = [{ id: userId, name, email }]
      }
    }

    return NextResponse.json({
      success: true,
      user: { id: user[0].id, name: user[0].name, email: user[0].email },
    })
  } catch (error) {
    console.error("Google OAuth error:", error)
    return NextResponse.json({ error: "OAuth failed" }, { status: 500 })
  }
}
