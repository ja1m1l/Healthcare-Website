import { NextResponse } from "next/server"
import { generateText } from "ai"
import { google } from "@ai-sdk/google"

export async function POST(req) {
  try {
    const { message } = await req.json()
    console.log("Testing Gemini API with message:", message)
    console.log("GEMINI_API_KEY exists:", !!process.env.GEMINI_API_KEY)
    console.log("GOOGLE_GENERATIVE_AI_API_KEY exists:", !!process.env.GOOGLE_GENERATIVE_AI_API_KEY)
    
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY
    
    if (!apiKey) {
      return NextResponse.json({ error: "API key is missing" }, { status: 500 })
    }
    
    console.log("Using API key length:", apiKey?.length)
    
    // Test with a simple prompt
    const { text } = await generateText({
      model: google("gemini-2.5-flash", { apiKey }),
      prompt: message || "Hello, can you respond with just 'API is working'?",
      maxTokens: 50,
    })
    
    console.log("Gemini response:", text)
    return NextResponse.json({ 
      success: true,
      response: text,
      apiKeyStatus: "valid"
    })
  } catch (error) {
    console.error("Gemini API Error:", error)
    return NextResponse.json({ 
      success: false,
      error: error.message,
      errorType: error.name,
      apiKeyStatus: "invalid_or_quota_exceeded"
    }, { status: 500 })
  }
}
