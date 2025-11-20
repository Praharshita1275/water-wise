import React, { useState, useEffect } from 'react'
import TipManager from '../components/TipManager'
import QuizManager from '../components/QuizManager'
import PledgeViewer from '../components/PledgeViewer'
import { db } from '../firebase'
import { collection, getDocs } from 'firebase/firestore'

export default function Admin() {
  const [activeTab, setActiveTab] = useState('tips')
  const [pledges, setPledges] = useState([])

  useEffect(() => {
    if (activeTab === 'pledges') {
      async function load() {
        const docs = await getDocs(collection(db, 'pledges'))
        setPledges(docs.docs.map(d => ({ id: d.id, ...d.data() })))
      }
      load()
    }
  }, [activeTab])

  return (
    <div className="container">
      <h1>🔧 Admin Panel</h1>
      <div className="admin-tabs" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setActiveTab('tips')}
          style={{ backgroundColor: activeTab === 'tips' ? '#667eea' : '#999' }}
        >
          Manage Tips
        </button>
        <button 
          onClick={() => setActiveTab('quiz')}
          style={{ backgroundColor: activeTab === 'quiz' ? '#667eea' : '#999' }}
        >
          Manage Quiz
        </button>
        <button 
          onClick={() => setActiveTab('pledges')}
          style={{ backgroundColor: activeTab === 'pledges' ? '#667eea' : '#999' }}
        >
          View Pledges
        </button>
      </div>

      {activeTab === 'tips' && <TipManager />}
      {activeTab === 'quiz' && <QuizManager />}
      {activeTab === 'pledges' && <PledgeViewer pledges={pledges} />}
    </div>
  )
}
