import React from 'react'

export default function UserProfile({ userProfile }) {
  const memberSinceDate = userProfile.createdAt?.toDate?.()
    ? userProfile.createdAt.toDate().toLocaleDateString()
    : 'Recently'

  return (
    <>
      <div style={{ marginBottom: '1rem' }}>
        <p><strong>📧 Email:</strong> {userProfile.email}</p>
        <p><strong>⭐ Points:</strong> {userProfile.points || 0}</p>
        <p><strong>🏅 Badges Earned:</strong> {userProfile.badges?.length || 0}</p>
      </div>
      
      {userProfile.badges?.length > 0 && (
        <>
          <p><strong>Your Badges:</strong></p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            {userProfile.badges.map(badge => (
              <span key={badge} className="badge">{badge}</span>
            ))}
          </div>
        </>
      )}
      
      <p style={{ fontSize: '0.9rem', color: '#666' }}>
        <strong>📅 Member Since:</strong> {memberSinceDate}
      </p>
    </>
  )
}
