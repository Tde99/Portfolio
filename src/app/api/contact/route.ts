import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Basic validation
    if (!name || name.length < 2) {
      return NextResponse.json({ success: false, message: 'Please provide a valid name.' })
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, message: 'Please provide a valid email.' })
    }

    if (!message || message.length < 10) {
      return NextResponse.json({ success: false, message: 'Please provide a message with at least 10 characters.' })
    }

    // For now, we'll store messages in a JSON file
    const messagesFile = path.join(process.cwd(), 'data', 'messages.json')

    // Ensure data directory exists
    const dataDir = path.join(process.cwd(), 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }

    // Read existing messages
    let messages = []
    if (fs.existsSync(messagesFile)) {
      const fileContent = fs.readFileSync(messagesFile, 'utf8')
      messages = JSON.parse(fileContent)
    }

    // Add new message
    const newMessage = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || 'Portfolio Contact',
      message: message.trim(),
      created_at: new Date().toISOString()
    }

    messages.push(newMessage)

    // Write back to file
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2))

    return NextResponse.json({ success: true, message: 'Message saved successfully. Thank you!' })

  } catch (error) {
    console.error('Error saving message:', error)
    return NextResponse.json({ success: false, message: 'Error saving message.' })
  }
}