import { NextResponse } from "next/server"

export async function POST(req) {
  try {
    // Clear user session/cookies
    const response = NextResponse.json({ success: true, message: "Logged out successfully" })

    // Clear any auth cookies if using them
    response.cookies.delete("user")
    response.cookies.delete("session")

    return response
  } catch (error) {
    console.error("Logout error:", error)
    return NextResponse.json({ error: "Logout failed" }, { status: 500 })
  }
}
