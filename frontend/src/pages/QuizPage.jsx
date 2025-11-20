import React, { useState, useEffect } from 'react'
import jsPDF from 'jspdf'

const STATIC_QUESTIONS = [
  {
    id: 'q1',
    question: 'How much water does a leaky tap waste per day?',
    options: ['5 liters', '20 liters', '50 liters', '100 liters'],
    correctAnswer: '20 liters',
  },
  {
    id: 'q2',
    question: 'What is the recommended maximum shower duration to save water?',
    options: ['10 minutes', '8 minutes', '5 minutes', '3 minutes'],
    correctAnswer: '5 minutes',
  },
  {
    id: 'q3',
    question: 'How many people lack safely managed drinking water globally?',
    options: ['500 million', '1 billion', '2 billion', '3 billion'],
    correctAnswer: '2 billion',
  },
  {
    id: 'q4',
    question: 'What percentage of water can be saved by using water-efficient toilets?',
    options: ['10%', '25%', '45%', '60%'],
    correctAnswer: '45%',
  },
  {
    id: 'q5',
    question: 'Which of the following is NOT a way to conserve water at home?',
    options: [
      'Taking shorter showers',
      'Fixing leaky taps',
      'Using more hot water',
      'Running full loads in washing machine',
    ],
    correctAnswer: 'Using more hot water',
  },
  {
    id: 'q6',
    question: 'How much water is used per minute during a typical shower?',
    options: ['5 liters', '8.5 liters', '12.5 liters', '15 liters'],
    correctAnswer: '12.5 liters',
  },
  {
    id: 'q7',
    question: 'What is SDG 6 focused on?',
    options: [
      'Good Health',
      'Clean Water and Sanitation',
      'Climate Action',
      'Sustainable Consumption',
    ],
    correctAnswer: 'Clean Water and Sanitation',
  },
  {
    id: 'q8',
    question: 'How much water can be saved by turning off the tap while brushing teeth?',
    options: ['2 liters', '4 liters', '8 liters', '12 liters'],
    correctAnswer: '8 liters',
  },
  {
    id: 'q9',
    question: 'What is a water footprint?',
    options: [
      'Physical mark left by water',
      'Total freshwater used to produce goods',
      'Water pressure in pipes',
      'Type of water pollution',
    ],
    correctAnswer: 'Total freshwater used to produce goods',
  },
  {
    id: 'q10',
    question: 'Which activity uses the most water in an average home?',
    options: ['Cooking', 'Cleaning dishes', 'Bathroom use', 'Laundry'],
    correctAnswer: 'Bathroom use',
  },
]

export default function QuizPage({ user }) {
  const [questions, setQuestions] = useState(STATIC_QUESTIONS)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleAnswerSelect = (optionIndex) => {
    setAnswers({
      ...answers,
      [currentQuestion]: optionIndex,
    })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    // Calculate score
    let correctCount = 0
    questions.forEach((question, index) => {
      if (answers[index] !== undefined) {
        const selectedOption = question.options[answers[index]]
        if (selectedOption === question.correctAnswer) {
          correctCount++
        }
      }
    })

    const percentage = Math.round((correctCount / questions.length) * 100)
    setScore(percentage)
    setShowResults(true)
    setSubmitted(true)
  }

  const generateCertificate = () => {
    const doc = new jsPDF('landscape', 'mm', 'a4')

    // Background
    doc.setFillColor(102, 126, 234)
    doc.rect(0, 0, 297, 210, 'F')

    // Decorative borders
    doc.setDrawColor(255, 255, 255)
    doc.setLineWidth(2)
    doc.rect(10, 10, 277, 190)
    doc.setLineWidth(1)
    doc.rect(13, 13, 271, 184)

    // Title
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(36)
    doc.setTextColor(255, 255, 255)
    doc.text('CERTIFICATE OF ACHIEVEMENT', 148.5, 50, { align: 'center' })

    // Subtitle
    doc.setFont('helvetica', 'italic')
    doc.setFontSize(14)
    doc.text('Water Conservation Quiz', 148.5, 62, { align: 'center' })

    // User info
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(12)
    doc.text('This certifies that', 148.5, 85, { align: 'center' })

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(18)
    doc.text(user.displayName || user.email.split('@')[0], 148.5, 100, {
      align: 'center',
    })

    // Achievement
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(12)
    doc.text('has successfully completed the Water Conservation Quiz', 148.5, 115, {
      align: 'center',
    })

    // Score
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text(`with a Score of ${score}%`, 148.5, 128, { align: 'center' })

    // Date
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    doc.text(`Date: ${today}`, 148.5, 150, { align: 'center' })

    // Footer
    doc.setFont('helvetica', 'italic')
    doc.setFontSize(9)
    doc.text('🌊 Water Wise - Promoting Water Conservation', 148.5, 190, {
      align: 'center',
    })

    doc.save(`Water_Conservation_Quiz_Certificate_${Date.now()}.pdf`)
  }

  const handleRetake = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowResults(false)
    setAnswers({})
    setSubmitted(false)
  }

  if (loading) {
    return <div className="container loading">Loading quiz...</div>
  }

  if (error) {
    return <div className="container error">{error}</div>
  }

  if (questions.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <p>❌ No quiz questions available.</p>
        </div>
      </div>
    )
  }

  if (showResults) {
    return (
      <div className="container page-container">
        <div className="quiz-results">
          <h2>Quiz Complete! 🎉</h2>

          <div className="score-display">
            <div className="score-circle">
              <span className="score-value">{score}%</span>
              <span className="score-label">Your Score</span>
            </div>
          </div>

          <div className="results-details">
            <h3>Results Summary</h3>
            <div className="details-grid">
              <div className="detail-item">
                <span className="label">Questions</span>
                <span className="value">{questions.length}</span>
              </div>
              <div className="detail-item">
                <span className="label">Correct</span>
                <span className="value">
                  {Object.values(answers).filter(
                    (ans, idx) => questions[idx].options[ans] === questions[idx].correctAnswer
                  ).length}
                </span>
              </div>
              <div className="detail-item">
                <span className="label">Status</span>
                <span className="value">{score >= 70 ? '✅ Passed' : '📚 Keep Learning'}</span>
              </div>
            </div>
          </div>

          <div className="feedback-section">
            {score >= 90 && <p className="feedback excellent">🌟 Excellent! You're a water conservation expert!</p>}
            {score >= 70 && score < 90 && (
              <p className="feedback good">👍 Great job! You have good water conservation knowledge.</p>
            )}
            {score >= 50 && score < 70 && (
              <p className="feedback fair">📖 Good effort! Review the tips to improve your knowledge.</p>
            )}
            {score < 50 && (
              <p className="feedback poor">💡 Keep learning! Check out our water conservation tips.</p>
            )}
          </div>

          <div className="results-actions">
            <button onClick={generateCertificate} className="btn-certificate">
              📄 Download Certificate
            </button>
            <button onClick={handleRetake} className="btn-retake">
              🔄 Retake Quiz
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container page-container">
      <div className="page-header">
        <h1>❓ Water Conservation Quiz</h1>
        <p>Test your knowledge about water conservation</p>
      </div>

      <div className="quiz-container">
        {/* Progress Bar */}
        <div className="quiz-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((currentQuestion + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
          <p className="progress-text">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        {/* Question */}
        <div className="quiz-question-container">
          <h2>{questions[currentQuestion].question}</h2>

          {/* Options */}
          <div className="options">
            {questions[currentQuestion].options.map((option, index) => (
              <label key={index} className="option-label">
                <input
                  type="radio"
                  name="answer"
                  value={index}
                  checked={answers[currentQuestion] === index}
                  onChange={() => handleAnswerSelect(index)}
                  disabled={submitted}
                />
                <span className="option-text">{option}</span>
              </label>
            ))}
          </div>

          {/* Buttons */}
          <div className="quiz-buttons">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="btn-nav"
            >
              ← Previous
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length !== questions.length}
                className="btn-submit"
              >
                Submit Quiz
              </button>
            ) : (
              <button onClick={handleNext} className="btn-nav">
                Next →
              </button>
            )}
          </div>
        </div>

        {/* Question Indicator */}
        <div className="question-indicator">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`indicator-dot ${
                index === currentQuestion
                  ? 'active'
                  : answers[index] !== undefined
                    ? 'answered'
                    : ''
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}
