require('dotenv').config()
const admin = require('firebase-admin')
const express = require('express')
const cors = require('cors')
const { generateReminder } = require('./functions/generateReminder')

// Initialize Firebase Admin
admin.initializeApp({
  projectId: process.env.FIREBASE_PROJECT_ID,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
})

const app = express()
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Generate AI reminder for a user
app.post('/api/reminder/:userId', async (req, res) => {
  try {
    const { userId } = req.params
    const reminder = await generateReminder(userId)
    res.json({ reminder })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

// Get all users' reminders
app.get('/api/reminders', async (req, res) => {
  try {
    const db = admin.firestore()
    const users = await db.collection('users').get()
    
    const reminders = []
    for (const userDoc of users.docs) {
      const reminder = await generateReminder(userDoc.id)
      reminders.push({ userId: userDoc.id, reminder })
    }
    
    res.json({ reminders })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Water Wise Backend running on port ${PORT}`)
})
