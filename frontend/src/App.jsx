import React, { useEffect, useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'
import About from './pages/About'
import TipsPage from './pages/TipsPage'
import QuizPage from './pages/QuizPage'
import PledgePage from './pages/PledgePage'
import ContactPage from './pages/ContactPage'
import Navbar from './components/Navbar'
import ChatBot from './components/ChatBot'
import { auth } from './firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { db } from './firebase'
import { doc, getDoc } from 'firebase/firestore'
import { initializeFirestoreData } from './utils/initializeFirestore'

export default function App() {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [currentPage, setCurrentPage] = useState('about')
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    // Initialize Firestore data on app start
    initializeFirestoreData().then(() => {
      setInitialized(true)
    })
  }, [])

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u)
      if (u) {
        try {
          const userDoc = await getDoc(doc(db, 'users', u.uid))
          setIsAdmin(userDoc.data()?.isAdmin || false)
        } catch (err) {
          console.error('Error checking admin status:', err)
        }
      }
    })
    return () => unsub()
  }, [])

  if (!user) return <Login />

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} />
      case 'tips':
        return <TipsPage user={user} />
      case 'quiz':
        return <QuizPage user={user} />
      case 'pledge':
        return <PledgePage user={user} />
      case 'about':
        return <About />
      case 'contact':
        return <ContactPage />
      case 'admin':
        return isAdmin ? <Admin /> : <Dashboard user={user} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <>
      <Navbar
        user={user}
        isAdmin={isAdmin}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      {renderPage()}
      <ChatBot />
    </>
  )
}
