import { NextResponse } from "next/server"
import { generateText } from "ai"
import { google } from "@ai-sdk/google"

export async function POST(req) {
  try {
    const { symptoms } = await req.json()
    console.log("AI Diagnosis API called with symptoms:", symptoms)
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
      prompt: `Patient symptoms: ${symptoms}`,
      system: `You are a medical triage assistant. Your role is to help patients understand potential causes of their symptoms and guide them on appropriate next steps.

      Please provide:
      1. Possible conditions that could cause these symptoms (from most to least likely)
      2. Red flag symptoms that require immediate medical attention
      3. Recommended next steps (self-care, when to see a doctor, when to seek emergency care)
      4. General information about the symptom patterns

      Important guidelines:
      - Always emphasize that this is not a diagnosis
      - Clearly state when emergency care is needed
      - Encourage consultation with healthcare professionals
      - Provide information in a clear, organized manner
      - Include appropriate disclaimers

      Format your response with clear headings and bullet points for easy reading.`,
      maxTokens: 1500,
    })
    console.log("AI Diagnosis response received:", text)
    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("Error in AI Diagnosis API:", error)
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
