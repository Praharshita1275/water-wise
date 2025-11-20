import React, { useState, useRef, useEffect } from 'react'

const CHATBOT_RESPONSES = {
  greeting: [
    "Hello! I'm your Water-Usage Advisor. How can I help you conserve water today?",
    "Hi there! 💧 Let me help you reduce your water usage.",
    "Welcome! I'm here to provide water conservation advice.",
  ],
  shower: [
    "Try limiting showers to 5 minutes. This saves about 12.5 liters per minute, totaling 62.5 liters per shower!",
    "Quick tip: Showers use 12.5 liters/min. A 5-min shower uses ~62.5L vs. a 10-min shower at 125L. That's 62.5L saved!",
  ],
  bath: [
    "Baths use about 150-200 liters of water. Showers are more efficient, using only 25-50 liters for the same cleaning.",
    "Did you know? One bath ≈ 4 showers in water usage. Consider switching to showers to save up to 200L per week!",
  ],
  tap: [
    "A dripping tap wastes 20 liters per day or ~7,300 liters per year. Fix any leaks immediately!",
    "Turning off taps while brushing teeth saves 8 liters of water. Do this 2x daily and save 5,840L annually!",
  ],
  toilet: [
    "Modern dual-flush toilets use 4.8L/flush vs. older 11L/flush. Upgrading can save 13,140L per year!",
    "Try using the 'half-flush' option for liquids. It saves 50% water per flush on average.",
  ],
  garden: [
    "Water plants early morning or evening to reduce evaporation by 50%. Avoid watering on hot days.",
    "Collect rainwater for gardening! A 1000L rainwater tank can supply a garden for weeks.",
  ],
  dishes: [
    "Washing dishes efficiently: fill a basin instead of running water continuously. This saves about 27 liters per wash.",
    "Use the dishwasher for full loads only. Modern dishwashers use less water than hand washing.",
  ],
  laundry: [
    "Run washing machines with full loads. A full load uses the same water as a partial load - about 40-60 liters.",
    "Tip: One full wash = water for 3 partial loads. Always maximize your washing machine's capacity!",
  ],
  cooking: [
    "Reuse water from rinsing vegetables for watering plants or cooking next time.",
    "Let hot tap water cool instead of running it down the drain. Use it for cleaning or watering plants.",
  ],
  tips: [
    "Here are my top water-saving tips:\n1. Fix leaks immediately\n2. Take shorter showers\n3. Turn off taps\n4. Full loads for washing\n5. Water plants smartly",
    "💧 Key tips: Check for leaks, fix drips, reduce shower time, turn off taps, use efficient appliances, water gardens wisely.",
  ],
  goal: [
    "A good daily water goal is under 100 liters per person (global avg is 150L). Start by fixing leaks and taking shorter showers!",
    "WHO recommends 20-50L per person per day for basic needs. Most people use 100-200L. Try to reduce gradually!",
  ],
  stats: [
    "Did you know? 2 billion people lack safe water. Every liter saved helps! Even small changes add up.",
    "By saving just 10L daily, you save 3,650L yearly - enough for someone's 25-day water supply!",
  ],
  help: [
    "I can help with:\n- Shower & bath tips\n- Fixing leaks\n- Toilet efficiency\n- Laundry & dishes\n- Garden watering\n- Daily water goals",
    "Ask me about: bathroom tips, kitchen tips, laundry, gardening, water usage stats, or conservation goals!",
  ],
}

function getBestResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim()

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) return CHATBOT_RESPONSES.greeting[0]
  if (msg.includes('shower')) return CHATBOT_RESPONSES.shower[0]
  if (msg.includes('bath')) return CHATBOT_RESPONSES.bath[0]
  if (msg.includes('tap') || msg.includes('leak') || msg.includes('drip')) return CHATBOT_RESPONSES.tap[0]
  if (msg.includes('toilet')) return CHATBOT_RESPONSES.toilet[0]
  if (msg.includes('garden') || msg.includes('plant') || msg.includes('outdoor')) return CHATBOT_RESPONSES.garden[0]
  if (msg.includes('dish') || msg.includes('washing')) return CHATBOT_RESPONSES.dishes[0]
  if (msg.includes('laundry') || msg.includes('clothes')) return CHATBOT_RESPONSES.laundry[0]
  if (msg.includes('cooking') || msg.includes('kitchen')) return CHATBOT_RESPONSES.cooking[0]
  if (msg.includes('tip') || msg.includes('advice') || msg.includes('help')) return CHATBOT_RESPONSES.help[0]
  if (msg.includes('goal') || msg.includes('target') || msg.includes('how much')) return CHATBOT_RESPONSES.goal[0]
  if (msg.includes('stat') || msg.includes('fact') || msg.includes('know')) return CHATBOT_RESPONSES.stats[0]

  return "Great question! I can help with water-saving tips for bathrooms, kitchens, laundry, gardening, and more. What would you like to know?"
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi! 👋 I\'m your Water-Usage Advisor. Ask me anything about saving water!' },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    // Add user message
    const userMsg = { type: 'user', text: inputValue }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setIsLoading(true)

    // Simulate typing delay
    setTimeout(() => {
      const response = getBestResponse(inputValue)
      setMessages((prev) => [...prev, { type: 'bot', text: response }])
      setIsLoading(false)
    }, 500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chatbot Button */}
      <button
        className="chatbot-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Water-Usage Advisor"
      >
        💧
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <h3>Water-Usage Advisor</h3>
            <button
              className="close-btn"
              onClick={() => setIsOpen(false)}
              title="Close chat"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.type}`}>
                <div className="message-content">
                  {msg.type === 'bot' && <span className="bot-icon">💧</span>}
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message bot">
                <div className="message-content">
                  <span className="bot-icon">💧</span>
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chatbot-input-container">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about water conservation..."
              className="chatbot-input"
            />
            <button
              onClick={handleSendMessage}
              className="send-btn"
              disabled={!inputValue.trim()}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  )
}
