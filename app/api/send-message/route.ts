import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { to, callType, message } = body

    // Simulate sending message (in production, integrate with Twilio, SMS gateway, etc.)
    console.log('Sending auto-message:', {
      to,
      callType,
      message,
      timestamp: new Date().toISOString()
    })

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Message sent successfully',
      details: {
        to,
        callType,
        sentAt: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('Error sending message:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
