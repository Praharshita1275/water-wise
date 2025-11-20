import React, { useEffect, useState } from 'react'
import { auth, db } from '../firebase'
import { signOut } from 'firebase/auth'
import TipOfDay from '../components/TipOfDay'
import QuizForm from '../components/QuizForm'
import PledgeForm from '../components/PledgeForm'
import UserProfile from '../components/UserProfile'
import AIReminder from '../components/AIReminder'
import { doc, getDoc } from 'firebase/firestore'

export default function Dashboard({ user }) {
  const [score, setScore] = useState(null)
  const [pledgeStatus, setPledgeStatus] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError('')

        // Load user profile
        const uRef = doc(db, 'users', user.uid)
        const uSnap = await getDoc(uRef)
        if (uSnap.exists()) {
          setUserProfile(uSnap.data())
        } else {
          // Create user profile if doesn't exist
          setUserProfile({
            uid: user.uid,
            email: user.email,
            points: 0,
            badges: []
          })
        }

        // Load quiz score
        const qRef = doc(db, 'quizScores', user.uid)
        const qSnap = await getDoc(qRef)
        if (qSnap.exists()) setScore(qSnap.data().score)

        // Load pledge status
        const pRef = doc(db, 'pledges', user.uid)
        const pSnap = await getDoc(pRef)
        if (pSnap.exists()) setPledgeStatus(pSnap.data())
      } catch (err) {
        console.error('Error loading dashboard:', err)
        setError('Failed to load some data. Please refresh.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user.uid])

  async function handleLogout() {
    try {
      await signOut(auth)
    } catch (err) {
      console.error('Error signing out:', err)
      setError('Failed to sign out')
    }
  }

  return (
    <div className="container">
      <header>
        <div>
          <h2>🌊 Welcome, {user.displayName || user.email.split('@')[0]}</h2>
          {userProfile && (
            <p>
              ⭐ Points: {userProfile.points} | 🏅 Badges: {userProfile.badges?.length || 0}
            </p>
          )}
        </div>
        <button onClick={handleLogout} style={{ backgroundColor: '#e74c3c' }}>
          Sign out
        </button>
      </header>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <p className="loading">Loading dashboard</p>
      ) : (
        <main>
          <section className="card">
            <h3>🌱 Daily Water Conservation Tip</h3>
            <TipOfDay userId={user.uid} />
          </section>

          <section className="card">
            <h3>🤖 AI Reminder</h3>
            <AIReminder userId={user.uid} />
          </section>

          <section className="card">
            <h3>📋 Water Conservation Quiz</h3>
            {score && <p>Last score: <strong>{score}%</strong></p>}
            {!score && <p>Test your water conservation knowledge!</p>}
            <QuizForm userId={user.uid} onSaved={(s)=>setScore(s)} />
          </section>

          <section className="card">
            <h3>✋ Water Saver Pledge</h3>
            {pledgeStatus ? (
              <>
                <p className="success">✓ You have pledged!</p>
                <p style={{ fontSize: '0.95rem', marginTop: '0.5rem' }}>
                  Goal: {pledgeStatus.waterReductionGoal}
                </p>
              </>
            ) : (
              <>
                <p>Commit to water conservation and get a certificate!</p>
                <PledgeForm user={user} onPledged={(p)=>setPledgeStatus(p)} />
              </>
            )}
          </section>

          {userProfile && (
            <section className="card">
              <h3>👤 My Profile</h3>
              <UserProfile userProfile={userProfile} />
            </section>
          )}
        </main>
      )}
    </div>
  )
}
