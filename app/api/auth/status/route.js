import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET(request) {
  const userId = request.cookies.get("user")?.value

  if (!userId) {
    return NextResponse.json({ isAuthenticated: false }, { status: 401 })
  }

  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email')
      .eq('id', userId)
      .single()

    if (error || !user) {
      console.error("Error fetching user from DB in /api/auth/status:", JSON.stringify(error))
      return NextResponse.json({ isAuthenticated: false }, { status: 401 })
    }

    return NextResponse.json({ isAuthenticated: true, user: { id: user.id, name: user.name, email: user.email } })
  } catch (error) {
    console.error("An unexpected error occurred in /api/auth/status:", error)
    return NextResponse.json({ isAuthenticated: false }, { status: 500 })
  }
}