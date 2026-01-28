// app/api/verify/route.js
import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase" // Changed import to supabase

export async function POST(req) {
  try {
    const { email } = await req.json()
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    // Use Supabase client to check if user exists
    const { data: users, error: dbError } = await supabase
      .from('users')
      .select('id, name, email')
      .eq('email', email)
      .limit(1);

    if (dbError) {
      console.error("Verify error (database query):", JSON.stringify(dbError));
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (!users || users.length === 0) {
      return NextResponse.json({ exists: false }, { status: 404 })
    }

    const user = users[0]
    return NextResponse.json({ exists: true, id: user.id, name: user.name, email: user.email })
  } catch (error) {
    console.error("Verify error:", error)
    return NextResponse.json({ error: "An unexpected error occurred", message: error.message }, { status: 500 })
  }
}