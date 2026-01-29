import { NextResponse } from "next/server"
import { generateText } from "ai"
import { google } from "@ai-sdk/google"

export async function POST(req) {
  try {
    const { query } = await req.json()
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
        "You are a helpful AI assistant trained to provide general health information. Always remind the user to consult with a healthcare professional for personalized medical advice.",
      maxTokens: 1000,
    })
    console.log("AI response received:", text)
    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("Error in AI Assistant API:", error)
    console.error("Error details:", {
      message: error.message,
      stack: error.stack,
      name: error.name
    })
    return NextResponse.json({ 
      error: error.message || "An error occurred while processing your request." 
    }, { status: 500 })
  }
}
