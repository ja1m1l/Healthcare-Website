import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    envVars: {
      GEMINI_API_KEY: {
        exists: !!process.env.GEMINI_API_KEY,
        length: process.env.GEMINI_API_KEY?.length,
        firstChar: process.env.GEMINI_API_KEY?.[0],
        lastChar: process.env.GEMINI_API_KEY?.[process.env.GEMINI_API_KEY?.length - 1]
      },
      NODE_ENV: process.env.NODE_ENV,
      allEnvKeys: Object.keys(process.env).filter(key => key.includes('GEMINI'))
    }
  })
}
