import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    message: 'Smart Flashcard API',
    version: '1.0.0',
    endpoints: {
      generateCards: 'POST /api/generate-cards',
      getProgress: 'GET /api/progress',
    },
  })
}
