import React, { useState, useEffect } from 'react'
import { getAIReminder } from '../services/aiReminderService'

export default function AIReminder({ userId }) {
  const [reminder, setReminder] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadReminder = async () => {
      try {
        setLoading(true)
        setError('')
        const reminderText = await getAIReminder(userId)
        setReminder(reminderText)
      } catch (err) {
        console.error('Failed to load reminder:', err)
        setError('Unable to load reminder')
        setReminder('Every drop counts! Keep practicing water conservation. 💧')
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      loadReminder()
    }
  }, [userId])

  const handleRefresh = async () => {
    try {
      setLoading(true)
      setError('')
      const reminderText = await getAIReminder(userId)
      setReminder(reminderText)
    } catch (err) {
      console.error('Failed to refresh reminder:', err)
      setError('Unable to refresh reminder')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card reminder-card">
      <div className="card-header">
        <h3>💡 AI Reminder</h3>
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="btn-refresh"
          title="Get a new reminder"
        >
          {loading ? '⟳' : '🔄'}
        </button>
      </div>

      {loading && !reminder ? (
        <div className="loading">Loading reminder...</div>
      ) : (
        <div className="reminder-content">
          {reminder && (
            <p className="reminder-text">{reminder}</p>
          )}
          {error && <p className="error-small">{error}</p>}
        </div>
      )}
    </div>
  )
}
