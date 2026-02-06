import { NextResponse } from "next/server"
import { generateText } from "ai"
import { google } from "@ai-sdk/google"

export async function POST(req) {
  try {
    // Validate request body
    let body;
    try {
      body = await req.json()
    } catch (parseError) {
      console.error("JSON parse error:", parseError)
      return NextResponse.json({ error: "Invalid JSON in request body" }, { status: 400 })
    }

    const { query } = body
    
    // Validate query
    if (!query || typeof query !== 'string') {
      console.error("Invalid query:", query)
      return NextResponse.json({ error: "Query is required and must be a string" }, { status: 400 })
    }

    if (query.trim().length === 0) {
      return NextResponse.json({ error: "Query cannot be empty" }, { status: 400 })
    }

    console.log("AI Assistant API called with query:", query)
    console.log("GEMINI_API_KEY exists:", !!process.env.GEMINI_API_KEY)
    console.log("GOOGLE_GENERATIVE_AI_API_KEY exists:", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY)
    
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY
    
    if (!apiKey) {
      console.error("Both API keys are missing!")
      return NextResponse.json({ error: "API key is missing" }, { status: 500 })
    }
    
    console.log("Using API key length:", apiKey?.length)
    
    const { text } = await generateText({
      model: google("gemini-2.5-flash", { apiKey }),
      prompt: query,
      system:
        "You are a helpful AI assistant trained to provide general health information.",
      maxTokens: 1000,
    })
    
    console.log("AI response received:", text)
    
    // Validate response
    if (!text || typeof text !== 'string') {
      console.error("Invalid AI response:", text)
      return NextResponse.json({ error: "Invalid response from AI service" }, { status: 500 })
    }
    
    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("Error in AI Assistant API:", error)
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name
    })
    
    // Handle specific error types
    if (error.message.includes('string did not match the expected pattern')) {
      return NextResponse.json({ 
        error: "Invalid request format. Please check your input and try again." 
      }, { status: 400 })
    }
    
    return NextResponse.json({ 
      error: error.message || "An error occurred while processing your request." 
    }, { status: 500 })
  }
}
