import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  try {
    const messagesFile = path.join(process.cwd(), 'data', 'messages.json')

    if (!fs.existsSync(messagesFile)) {
      return NextResponse.json([])
    }

    const fileContent = fs.readFileSync(messagesFile, 'utf8')
    const messages = JSON.parse(fileContent)

    // Sort by creation date, newest first
    messages.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    return NextResponse.json(messages)

  } catch (error) {
    console.error('Error reading messages:', error)
    return NextResponse.json([])
  }
}