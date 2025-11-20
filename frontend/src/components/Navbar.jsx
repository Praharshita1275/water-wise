import React, { useState } from 'react'
import { auth } from '../firebase'
import { signOut } from 'firebase/auth'

export default function Navbar({ user, isAdmin, currentPage, setCurrentPage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setMobileMenuOpen(false)
    } catch (err) {
      console.error('Error signing out:', err)
    }
  }

  const navItems = [
    { id: 'about', label: 'About', icon: 'ℹ️' },
    { id: 'tips', label: 'Tips', icon: '💧' },
    { id: 'quiz', label: 'Quiz', icon: '❓' },
    { id: 'pledge', label: 'Pledge', icon: '✋' },
    { id: 'contact', label: 'Contact', icon: '📞' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => setCurrentPage('about')}>
          <span className="logo-icon">🌊</span>
          <span className="logo-text">Water Wise</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links */}
        <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => {
                  setCurrentPage(item.id)
                  setMobileMenuOpen(false)
                }}
              >
                {item.label}
              </button>
            </li>
          ))}

          {isAdmin && (
            <li>
              <button
                className={`nav-link admin-btn ${currentPage === 'admin' ? 'active' : ''}`}
                onClick={() => {
                  setCurrentPage('admin')
                  setMobileMenuOpen(false)
                }}
              >
                Admin Panel
              </button>
            </li>
          )}
        </ul>

        {/* User Menu */}
        <div className="navbar-user">
          <span className="user-email">
            {user?.displayName || user?.email?.split('@')[0]}
          </span>
          <button onClick={handleLogout} className="logout-btn">
            Sign out
          </button>
        </div>
      </div>
    </nav>
  )
}
