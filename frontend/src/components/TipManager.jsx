import React, { useState, useEffect } from 'react'
import { db } from '../firebase'
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore'

export default function TipManager() {
  const [tips, setTips] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('General')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadTips()
  }, [])

  async function loadTips() {
    try {
      setError('')
      const qSnap = await getDocs(collection(db, 'tips'))
      setTips(qSnap.docs.map(d => ({ id: d.id, ...d.data() })))
    } catch (err) {
      console.error('Error loading tips:', err)
      setError('Failed to load tips')
    }
  }

  async function handleAdd(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError('Please fill in all fields')
      return
    }

    try {
      setLoading(true)
      setError('')
      
      await addDoc(collection(db, 'tips'), {
        title,
        content,
        category,
        createdAt: new Date()
      })

      setTitle('')
      setContent('')
      setCategory('General')
      await loadTips()
    } catch (err) {
      console.error('Error adding tip:', err)
      setError('Failed to add tip')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this tip?')) return
    
    try {
      setError('')
      await deleteDoc(doc(db, 'tips', id))
      await loadTips()
    } catch (err) {
      console.error('Error deleting tip:', err)
      setError('Failed to delete tip')
    }
  }

  return (
    <div className="card">
      <h3>➕ Add New Tip</h3>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleAdd}>
        <input
          placeholder="Tip title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Tip content (detailed description)"
          value={content}
          onChange={e => setContent(e.target.value)}
          rows="4"
          required
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option>General</option>
          <option>Bathroom</option>
          <option>Kitchen</option>
          <option>Garden</option>
          <option>Laundry</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : '➕ Add Tip'}
        </button>
      </form>

      <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>
        📚 Existing Tips ({tips.length})
      </h3>
      {tips.length === 0 ? (
        <p>No tips yet. Add your first one above!</p>
      ) : (
        tips.map(tip => (
          <div key={tip.id} style={{ padding: '1rem', border: '1px solid #ddd', marginBottom: '1rem', borderRadius: '4px' }}>
            <h4>{tip.title}</h4>
            <p>{tip.content}</p>
            <p><small>📂 Category: {tip.category}</small></p>
            <button 
              onClick={() => handleDelete(tip.id)} 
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
