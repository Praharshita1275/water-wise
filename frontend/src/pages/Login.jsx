import React, { useState } from 'react'
import { auth, googleProvider, db } from '../firebase'
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignup, setIsSignup] = useState(false)
  const [error, setError] = useState('')

  async function handleGoogle() {
    try {
      const res = await signInWithPopup(auth, googleProvider)
      const user = res.user
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        name: user.displayName || null,
        createdAt: new Date(),
        points: 0,
        badges: []
      }, { merge: true })
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleSignup(e) {
    e.preventDefault()
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password)
      const user = res.user
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        createdAt: new Date(),
        points: 0,
        badges: []
      })
      setIsSignup(false)
      setEmail('')
      setPassword('')
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleLogin(e) {
    e.preventDefault()
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="center">
      <h1>🌊 Water Wise</h1>
      <p style={{ color: 'white', marginBottom: '2rem' }}>Water Conservation Tips Portal</p>
      <div className="card">
        {error && <p className="error">{error}</p>}
        <form onSubmit={isSignup ? handleSignup : handleLogin}>
          <input 
            placeholder="Email" 
            value={email} 
            onChange={e=>setEmail(e.target.value)}
            required
          />
          <input 
            placeholder="Password" 
            type="password" 
            value={password} 
            onChange={e=>setPassword(e.target.value)}
            required
          />
          <button type="submit">{isSignup ? 'Sign up' : 'Login'}</button>
        </form>
        <hr />
        <p style={{ textAlign: 'center', marginBottom: '1rem' }}>
          {isSignup ? 'Already have an account? ' : 'Don\'t have an account? '}
          <a href="#" onClick={() => setIsSignup(!isSignup)} style={{ color: '#667eea', cursor: 'pointer' }}>
            {isSignup ? 'Login' : 'Sign up'}
          </a>
        </p>
        <button onClick={handleGoogle}>Sign in with Google</button>
      </div>
    </div>
  )
}
