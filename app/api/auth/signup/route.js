// app/api/auth/signup/route.js
import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import bcrypt from "bcryptjs"

export async function POST(req) {
  try {
    const { name, email, password } = await req.json()
    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if email already exists
    const { data: existingUsers, error: existingError } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .limit(1);

    if (existingError) {
      // Log the full error object as a string
      console.error("Database error during signup (checking existing user):", JSON.stringify(existingError));
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (existingUsers && existingUsers.length > 0) {
      return NextResponse.json({ error: "Email already in use" }, { status: 400 })
    }

    const id = crypto.randomUUID()
    const passwordHash = await bcrypt.hash(password, 10)

    // Insert new user
    const { error: insertError } = await supabase
      .from('users')
      .insert({ id, name, email, password_hash: passwordHash });

    if (insertError) {
      // Log the full error object as a string
      console.error("Database error during signup (inserting new user):", JSON.stringify(insertError));
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    const response = NextResponse.json({ success: true, id, name, email })

    // Set an HttpOnly cookie with the user's ID
    response.cookies.set("user", id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Use secure in production
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    })

    return response
  } catch (error) {
    console.error("Error in signup:", error)
    return NextResponse.json({ error: "An unexpected error occurred", message: error.message }, { status: 500 })
  }
}