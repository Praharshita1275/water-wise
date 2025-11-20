/**
 * AI Reminder Service - Connects to backend for personalized reminders
 */

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

export async function getAIReminder(userId) {
  try {
    const response = await fetch(`${BACKEND_URL}/api/reminder/${userId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const data = await response.json()
    return data.reminder
  } catch (error) {
    console.error('Error getting AI reminder:', error)
    // Return fallback message
    return 'Every drop counts! Keep practicing water conservation habits. 💧'
  }
}

export async function getAllReminders() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/reminders`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`)
    }

    const data = await response.json()
    return data.reminders || []
  } catch (error) {
    console.error('Error getting all reminders:', error)
    return []
  }
}
