import React, { useState, useEffect } from 'react'
import { db } from '../firebase'
import { collection, getDocs, addDoc, deleteDoc, doc, query, where } from 'firebase/firestore'

export default function TipOfDay({ userId }) {
  const [tip, setTip] = useState(null)
  const [bookmarked, setBookmarked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadTip()
  }, [userId])

  async function loadTip() {
    try {
      setLoading(true)
      setError('')
      const qSnap = await getDocs(collection(db, 'tips'))
      const tips = qSnap.docs.map(d => ({ id: d.id, ...d.data() }))

      if (tips.length > 0) {
        const randomTip = tips[Math.floor(Math.random() * tips.length)]
        setTip(randomTip)

        const bookmarksRef = collection(db, 'users', userId, 'bookmarks')
        const bookmarkQ = query(bookmarksRef, where('tipId', '==', randomTip.id))
        const bookmarkSnap = await getDocs(bookmarkQ)
        setBookmarked(bookmarkSnap.size > 0)
      } else {
        setError('No tips available yet. Admin will add tips soon!')
      }
    } catch (err) {
      console.error('Error loading tip:', err)
      setError('Failed to load tip. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function toggleBookmark() {
    if (!tip) return
    try {
      const bookmarksRef = collection(db, 'users', userId, 'bookmarks')
      
      if (bookmarked) {
        const q = query(bookmarksRef, where('tipId', '==', tip.id))
        const qSnap = await getDocs(q)
        qSnap.docs.forEach(d => deleteDoc(d.ref))
      } else {
        await addDoc(bookmarksRef, {
          tipId: tip.id,
          title: tip.title,
          addedAt: new Date()
        })
      }
      setBookmarked(!bookmarked)
    } catch (err) {
      console.error('Error bookmarking:', err)
      setError('Failed to update bookmark')
    }
  }

  if (loading) return <p className="loading">Loading tip</p>
  if (error) return <p className="error">{error}</p>

  return (
    <>
      {tip ? (
        <>
          <h4>{tip.title}</h4>
          <p>{tip.content}</p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '1rem' }}>
            <strong>Category:</strong> {tip.category}
          </p>
          <button onClick={toggleBookmark} style={{ marginTop: '1rem' }}>
            {bookmarked ? '⭐ Bookmarked' : '☆ Bookmark'}
          </button>
        </>
      ) : (
        <p>No tip available</p>
      )}
    </>
  )
}
