import React, { useState, useEffect } from 'react'
import { db } from '../firebase'
import { collection, getDocs, doc, setDoc } from 'firebase/firestore'

export default function QuizForm({ userId, onSaved }) {
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadQuestions()
  }, [])

  async function loadQuestions() {
    try {
      setLoading(true)
      setError('')
      const qSnap = await getDocs(collection(db, 'quizQuestions'))
      const quizs = qSnap.docs.map(d => ({ id: d.id, ...d.data() }))
      
      if (quizs.length === 0) {
        setError('No quiz questions available yet. Admin will add them soon!')
      } else {
        setQuestions(quizs)
      }
    } catch (err) {
      console.error('Error loading quiz:', err)
      setError('Failed to load quiz questions')
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!questions.length) {
      setError('No questions to submit')
      return
    }

    let correct = 0
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++
    })

    const percentage = Math.round((correct / questions.length) * 100)
    setScore(percentage)

    if (percentage === 100) {
      setFeedback('🎉 Perfect score! You are a water conservation expert!')
    } else if (percentage >= 80) {
      setFeedback('👍 Great job! You understand water conservation well.')
    } else if (percentage >= 60) {
      setFeedback('📚 Good effort! Keep learning about water conservation.')
    } else {
      setFeedback('💡 Keep exploring! Water conservation is important for our future.')
    }

    try {
      await setDoc(doc(db, 'quizScores', userId), {
        score: percentage,
        correct,
        total: questions.length,
        submittedAt: new Date()
      })
      onSaved(percentage)
    } catch (err) {
      console.error('Error saving score:', err)
      setError('Failed to save score')
    }

    setSubmitted(true)
  }

  if (loading) return <p className="loading">Loading quiz</p>
  if (error) return <p className="error">{error}</p>

  if (submitted) {
    return (
      <>
        <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Score: <strong>{score}%</strong></p>
        <p className="info">{feedback}</p>
        <button onClick={() => {
          setSubmitted(false)
          setScore(null)
          setAnswers({})
          setFeedback('')
        }}>
          Retake Quiz
        </button>
      </>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      {questions.map((q, idx) => (
        <div key={q.id} className="quiz-question">
          <h4>{idx + 1}. {q.question}</h4>
          {q.options?.map((opt, i) => (
            <label key={i}>
              <input
                type="radio"
                name={q.id}
                value={opt}
                onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}
                required={idx === 0}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button type="submit" disabled={!questions.length || Object.keys(answers).length === 0}>
        Submit Quiz
      </button>
    </form>
  )
}
