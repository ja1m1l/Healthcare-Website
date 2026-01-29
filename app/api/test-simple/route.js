import { NextResponse } from "next/server"

export async function POST(req) {
  try {
    const { query } = await req.json()
    console.log("Simple test API called with query:", query)
    
    // Test without AI SDK first
    return NextResponse.json({ 
      response: `This is a test response for: "${query}". The API is working, but the AI SDK might have issues.` 
    })
  } catch (error) {
    console.error("Error in simple test API:", error)
    return NextResponse.json({ 
      error: error.message || "An error occurred while processing your request." 
    }, { status: 500 })
  }
}
