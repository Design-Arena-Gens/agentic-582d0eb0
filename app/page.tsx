'use client'

import { useState, useEffect } from 'react'

type CallType = 'incoming' | 'outgoing' | 'missed'

interface Call {
  id: string
  type: CallType
  phoneNumber: string
  timestamp: Date
  messageSent: boolean
}

interface CallLog {
  id: string
  type: CallType
  phoneNumber: string
  timestamp: string
  messageSent: boolean
  message: string
}

export default function Home() {
  const [calls, setCalls] = useState<CallLog[]>([])
  const [phoneNumber, setPhoneNumber] = useState('')
  const [callType, setCallType] = useState<CallType>('incoming')
  const [autoMessageEnabled, setAutoMessageEnabled] = useState(true)
  const [customMessage, setCustomMessage] = useState({
    incoming: 'Thank you for calling! I will get back to you shortly.',
    outgoing: 'I just called you. Please call me back when you get a chance.',
    missed: 'Sorry I missed your call! I will contact you as soon as possible.'
  })

  const simulateCall = async (type: CallType, phone: string) => {
    const callId = Date.now().toString()
    const message = customMessage[type]

    const newCall: CallLog = {
      id: callId,
      type,
      phoneNumber: phone,
      timestamp: new Date().toISOString(),
      messageSent: autoMessageEnabled,
      message: autoMessageEnabled ? message : 'Auto-message disabled'
    }

    // Add to call log
    setCalls(prev => [newCall, ...prev])

    // Send auto-message
    if (autoMessageEnabled) {
      await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: phone,
          callType: type,
          message
        })
      })
    }
  }

  const handleSimulateCall = (e: React.FormEvent) => {
    e.preventDefault()
    if (phoneNumber) {
      simulateCall(callType, phoneNumber)
      setPhoneNumber('')
    }
  }

  const getCallIcon = (type: CallType) => {
    switch (type) {
      case 'incoming':
        return '📞'
      case 'outgoing':
        return '📱'
      case 'missed':
        return '❌'
    }
  }

  const getCallColor = (type: CallType) => {
    switch (type) {
      case 'incoming':
        return 'bg-green-100 border-green-300'
      case 'outgoing':
        return 'bg-blue-100 border-blue-300'
      case 'missed':
        return 'bg-red-100 border-red-300'
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          📞 Call Notification Agent
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Control Panel */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Control Panel</h2>

            {/* Auto-message toggle */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoMessageEnabled}
                  onChange={(e) => setAutoMessageEnabled(e.target.checked)}
                  className="w-5 h-5 mr-3"
                />
                <span className="text-lg font-medium text-gray-700">
                  Enable Auto-Messages
                </span>
              </label>
            </div>

            {/* Simulate Call Form */}
            <form onSubmit={handleSimulateCall} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1234567890"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Call Type
                </label>
                <select
                  value={callType}
                  onChange={(e) => setCallType(e.target.value as CallType)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                >
                  <option value="incoming">Incoming Call</option>
                  <option value="outgoing">Outgoing Call</option>
                  <option value="missed">Missed Call</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
              >
                Simulate Call
              </button>
            </form>

            {/* Custom Messages */}
            <div className="mt-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Custom Messages</h3>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Incoming Call Message
                </label>
                <textarea
                  value={customMessage.incoming}
                  onChange={(e) => setCustomMessage(prev => ({ ...prev, incoming: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-900"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Outgoing Call Message
                </label>
                <textarea
                  value={customMessage.outgoing}
                  onChange={(e) => setCustomMessage(prev => ({ ...prev, outgoing: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-900"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Missed Call Message
                </label>
                <textarea
                  value={customMessage.missed}
                  onChange={(e) => setCustomMessage(prev => ({ ...prev, missed: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-900"
                  rows={2}
                />
              </div>
            </div>
          </div>

          {/* Call Log */}
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Call Log</h2>

            {calls.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No calls yet</p>
                <p className="text-sm mt-2">Simulate a call to see it appear here</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {calls.map((call) => (
                  <div
                    key={call.id}
                    className={`p-4 border-2 rounded-lg ${getCallColor(call.type)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{getCallIcon(call.type)}</span>
                        <div>
                          <p className="font-semibold text-gray-800 capitalize">
                            {call.type} Call
                          </p>
                          <p className="text-sm text-gray-600">{call.phoneNumber}</p>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${call.messageSent ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-600'}`}>
                        {call.messageSent ? '✓ Sent' : '✗ Not Sent'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {new Date(call.timestamp).toLocaleString()}
                    </p>
                    <div className="bg-white bg-opacity-50 p-2 rounded text-sm text-gray-700">
                      <strong>Message:</strong> {call.message}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 text-white">
          <h3 className="text-xl font-semibold mb-3">How It Works</h3>
          <ul className="space-y-2 text-sm">
            <li>✓ <strong>Incoming Calls:</strong> Automatically sends a message when you receive a call</li>
            <li>✓ <strong>Outgoing Calls:</strong> Sends a follow-up message after you make a call</li>
            <li>✓ <strong>Missed Calls:</strong> Sends an apology message for calls you couldn't answer</li>
            <li>✓ <strong>Custom Messages:</strong> Personalize auto-responses for each call type</li>
            <li>✓ <strong>Real-time Logging:</strong> Track all calls and message statuses in one place</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
