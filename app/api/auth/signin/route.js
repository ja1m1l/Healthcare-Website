// app/api/auth/signin/route.js
import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase" // Changed import to supabase
import bcrypt from "bcryptjs"

export async function POST(req) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { data: rows, error: dbError } = await supabase
      .from('users')
      .select('id, name, email, password_hash')
      .eq('email', email)
      .limit(1);

    if (dbError) {
      console.error("Database error during sign-in:", dbError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (!rows || rows.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const user = rows[0]
    const valid = await bcrypt.compare(password, user.password_hash)
    if (!valid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const response = NextResponse.json({ success: true, id: user.id, name: user.name, email: user.email })

    // Set an HttpOnly cookie with the user's ID
    response.cookies.set("user", user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure in production
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    })

    return response
  } catch (error) {
    console.error("Error in sign-in:", error)
    return NextResponse.json({ error: "An unexpected error occurred", message: error.message }, { status: 500 })
  }
}