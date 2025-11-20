import React from 'react'

export default function PledgeViewer({ pledges }) {
  return (
    <div className="card">
      <h3>📋 User Pledges ({pledges.length})</h3>
      {pledges.length === 0 ? (
        <p>No pledges yet. Users will start pledging soon!</p>
      ) : (
        <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
          {pledges.map((p, idx) => (
            <div key={p.id} style={{ 
              padding: '1rem', 
              border: '1px solid #ddd', 
              marginBottom: '1rem', 
              borderRadius: '4px',
              backgroundColor: idx % 2 === 0 ? '#f9f9f9' : 'white'
            }}>
              <h4 style={{ marginBottom: '0.5rem' }}>{p.name || 'Anonymous'}</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <strong>📧 Email:</strong> {p.email}
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <strong>🎯 Goal:</strong> {p.waterReductionGoal || 'Not specified'}
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <strong>📅 Date:</strong> {p.pledgedAt?.toDate?.().toLocaleDateString() || 'N/A'}
              </p>
              <span className="badge">{p.status || 'active'}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
