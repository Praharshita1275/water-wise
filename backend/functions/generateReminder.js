const admin = require('firebase-admin')

let openai = null
try {
  if (process.env.OPENAI_API_KEY) {
    const { OpenAI } = require('openai')
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  }
} catch (err) {
  console.warn('OpenAI not available:', err.message)
}

async function generateReminder(userId) {
  const db = admin.firestore()
  
  // Get user data
  const userDoc = await db.collection('users').doc(userId).get()
  if (!userDoc.exists) return 'User not found'
  
  const userData = userDoc.data()
  
  // Get user's quiz score
  const quizDoc = await db.collection('quizScores').doc(userId).get()
  const quizData = quizDoc.exists ? quizDoc.data() : { score: 0 }
  
  // Get user's bookmarked tips
  const bookmarks = await db.collection('users').doc(userId).collection('bookmarks').get()
  const bookmarkTitles = bookmarks.docs.map(d => d.data().title).join(', ') || 'None'

  // Build prompt
  const prompt = `Generate a personalized water conservation reminder for a user with the following profile:
- Quiz Score: ${quizData.score}%
- Interested Tips: ${bookmarkTitles}
- Member Email: ${userData.email}

The reminder should be:
- Brief (1-2 sentences)
- Personalized based on their interests
- Actionable and specific
- Encouraging

Return only the reminder text, no JSON or extra formatting.`

  try {
    if (!openai) {
      return 'Every drop counts! Keep practicing water conservation habits.'
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 100,
    })
    
    return response.choices[0].message.content
  } catch (err) {
    console.error('OpenAI error:', err.message)
    return 'Every drop counts! Keep practicing water conservation habits.'
  }
}

module.exports = { generateReminder }
