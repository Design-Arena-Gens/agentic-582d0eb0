import { NextResponse } from 'next/server'

// Webhook endpoint for real phone system integration (Twilio, etc.)
export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Handle different call events
    const { CallStatus, Direction, From, To, CallSid } = body

    let callType: 'incoming' | 'outgoing' | 'missed' = 'incoming'

    if (Direction === 'outbound-api') {
      callType = 'outgoing'
    } else if (CallStatus === 'no-answer' || CallStatus === 'busy') {
      callType = 'missed'
    }

    console.log('Webhook received:', {
      callType,
      from: From,
      to: To,
      status: CallStatus,
      sid: CallSid,
      timestamp: new Date().toISOString()
    })

    // Process the call and send auto-message
    // This would integrate with your message sending logic

    return NextResponse.json({
      success: true,
      message: 'Webhook processed',
      callType
    })

  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { success: false, error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
