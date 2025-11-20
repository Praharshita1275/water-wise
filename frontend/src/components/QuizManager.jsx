import React, { useState, useEffect } from 'react'
import { db } from '../firebase'
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore'

export default function QuizManager() {
  const [questions, setQuestions] = useState([])
  const [question, setQuestion] = useState('')
  const [option1, setOption1] = useState('')
  const [option2, setOption2] = useState('')
  const [option3, setOption3] = useState('')
  const [option4, setOption4] = useState('')
  const [correctAnswer, setCorrectAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadQuestions()
  }, [])

  async function loadQuestions() {
    try {
      setError('')
      const qSnap = await getDocs(collection(db, 'quizQuestions'))
      setQuestions(qSnap.docs.map(d => ({ id: d.id, ...d.data() })))
    } catch (err) {
      console.error('Error loading questions:', err)
      setError('Failed to load questions')
    }
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!question.trim() || !option1.trim() || !option2.trim() || !option3.trim() || !option4.trim() || !correctAnswer) {
      setError('Please fill in all fields and select a correct answer')
      return
    }

    try {
      setLoading(true)
      setError('')

      await addDoc(collection(db, 'quizQuestions'), {
        question,
        options: [option1, option2, option3, option4],
        correctAnswer,
        createdAt: new Date()
      })

      setQuestion('')
      setOption1('')
      setOption2('')
      setOption3('')
      setOption4('')
      setCorrectAnswer('')
      await loadQuestions()
    } catch (err) {
      console.error('Error adding question:', err)
      setError('Failed to add question')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this question?')) return
    
    try {
      setError('')
      await deleteDoc(doc(db, 'quizQuestions', id))
      await loadQuestions()
    } catch (err) {
      console.error('Error deleting question:', err)
      setError('Failed to delete question')
    }
  }

  return (
    <div className="card">
      <h3>➕ Add New Question</h3>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleAdd}>
        <textarea
          placeholder="Quiz question"
          value={question}
          onChange={e => setQuestion(e.target.value)}
          rows="2"
          required
        />
        <input 
          placeholder="Option 1" 
          value={option1} 
          onChange={e => setOption1(e.target.value)} 
          required 
        />
        <input 
          placeholder="Option 2" 
          value={option2} 
          onChange={e => setOption2(e.target.value)} 
          required 
        />
        <input 
          placeholder="Option 3" 
          value={option3} 
          onChange={e => setOption3(e.target.value)} 
          required 
        />
        <input 
          placeholder="Option 4" 
          value={option4} 
          onChange={e => setOption4(e.target.value)} 
          required 
        />
        
        <select value={correctAnswer} onChange={e => setCorrectAnswer(e.target.value)} required>
          <option value="">✓ Select correct answer</option>
          <option value={option1}>{option1 || 'Option 1'}</option>
          <option value={option2}>{option2 || 'Option 2'}</option>
          <option value={option3}>{option3 || 'Option 3'}</option>
          <option value={option4}>{option4 || 'Option 4'}</option>
        </select>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : '➕ Add Question'}
        </button>
      </form>

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>
        ❓ Existing Questions ({questions.length})
      </h3>
      {questions.length === 0 ? (
        <p>No questions yet. Add your first one above!</p>
      ) : (
        questions.map((q, idx) => (
          <div key={q.id} style={{ padding: '1rem', border: '1px solid #ddd', marginBottom: '1rem', borderRadius: '4px' }}>
            <h4>{idx + 1}. {q.question}</h4>
            <p style={{ fontSize: '0.9rem' }}>
              <strong>Options:</strong> {q.options?.join(' | ')}
            </p>
            <p style={{ fontSize: '0.9rem', color: '#28a745' }}>
              <strong>✓ Correct:</strong> {q.correctAnswer}
            </p>
            <button 
              onClick={() => handleDelete(q.id)} 
              style={{ backgroundColor: '#dc3545', marginTop: '0.5rem' }}
            >
              🗑️ Delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}
