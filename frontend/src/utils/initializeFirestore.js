import { db } from '../firebase'
import { collection, getDocs, addDoc } from 'firebase/firestore'

// Sample data to initialize
const SAMPLE_TIPS = [
  {
    title: 'Take Shorter Showers',
    content: 'Reduce shower time to 5 minutes to save up to 12.5 gallons per day. Use a timer to help you stay on track.',
    category: 'Bathroom',
  },
  {
    title: 'Fix Leaking Toilets',
    content: 'A single leaking toilet can waste up to 200 gallons daily. Fix leaks promptly - they are usually inexpensive to repair.',
    category: 'Bathroom',
  },
  {
    title: 'Run Full Loads Only',
    content: 'Always run dishwasher and washing machine with full loads to save water and energy.',
    category: 'Laundry',
  },
  {
    title: 'Install Water-Efficient Fixtures',
    content: 'Replace old fixtures with low-flow showerheads and faucet aerators to reduce water usage by 25-60%.',
    category: 'General',
  },
  {
    title: 'Water Your Garden Wisely',
    content: 'Water plants early morning or evening to reduce evaporation. Use drip irrigation systems for efficiency.',
    category: 'Garden',
  },
]

const SAMPLE_QUESTIONS = [
  {
    question: 'How much water does the average American use daily?',
    options: ['50 gallons', '80 gallons', '120 gallons', '150 gallons'],
    correctAnswer: '80 gallons',
  },
  {
    question: 'What\'s the most effective way to save water at home?',
    options: ['Shorter showers', 'Fix leaks', 'New appliances', 'All of the above'],
    correctAnswer: 'All of the above',
  },
  {
    question: 'How much water can fixing a leaky toilet save annually?',
    options: ['5,000 gallons', '15,000 gallons', '30,000 gallons', '50,000 gallons'],
    correctAnswer: '30,000 gallons',
  },
  {
    question: 'What is the ideal shower duration to save water?',
    options: ['10 minutes', '7 minutes', '5 minutes', '3 minutes'],
    correctAnswer: '5 minutes',
  },
  {
    question: 'Which uses more water: dishwasher or hand washing?',
    options: ['Dishwasher', 'Hand washing', 'They use same', 'Depends on dishes'],
    correctAnswer: 'Hand washing',
  },
  {
    question: 'What percentage of household water is used in bathrooms?',
    options: ['20%', '35%', '50%', '75%'],
    correctAnswer: '50%',
  },
  {
    question: 'How much water does a leaky faucet waste annually?',
    options: ['3,000 gallons', '8,000 gallons', '15,000 gallons', '25,000 gallons'],
    correctAnswer: '8,000 gallons',
  },
  {
    question: 'Best time to water outdoor plants?',
    options: ['Noon', 'Afternoon', 'Morning', 'Evening'],
    correctAnswer: 'Morning',
  },
  {
    question: 'What is the average person\'s water footprint annually?',
    options: ['50,000 liters', '100,000 liters', '200,000 liters', '350,000 liters'],
    correctAnswer: '350,000 liters',
  },
  {
    question: 'How much water is lost through lawn irrigation waste?',
    options: ['10%', '25%', '40%', '50%'],
    correctAnswer: '50%',
  },
]

// Initialize Firestore with sample data if collections are empty
export async function initializeFirestoreData() {
  try {
    // Check and create tips
    const tipsSnapshot = await getDocs(collection(db, 'tips'))
    if (tipsSnapshot.empty) {
      console.log('Creating sample tips...')
      
      for (let i = 0; i < SAMPLE_TIPS.length; i++) {
        await addDoc(collection(db, 'tips'), {
          ...SAMPLE_TIPS[i],
          createdAt: new Date(),
        })
      }
      console.log('Sample tips created successfully')
    }

    // Check and create quiz questions
    const quizSnapshot = await getDocs(collection(db, 'quizQuestions'))
    if (quizSnapshot.empty) {
      console.log('Creating sample quiz questions...')
      
      for (let i = 0; i < SAMPLE_QUESTIONS.length; i++) {
        await addDoc(collection(db, 'quizQuestions'), {
          ...SAMPLE_QUESTIONS[i],
          createdAt: new Date(),
        })
      }
      console.log('Sample quiz questions created successfully')
    }

    return true
  } catch (error) {
    console.error('Error initializing Firestore:', error)
    return false
  }
}

// Get backend URL from env or default
export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

// Helper to call backend API
export async function callBackendAPI(endpoint, method = 'GET', data = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    }

    if (data && (method === 'POST' || method === 'PUT')) {
      options.body = JSON.stringify(data)
    }

    const response = await fetch(`${BACKEND_URL}${endpoint}`, options)
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error(`Backend API Error [${endpoint}]:`, error)
    throw error
  }
}
