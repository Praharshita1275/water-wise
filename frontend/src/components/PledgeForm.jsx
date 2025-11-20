import React, { useState } from 'react'
import jsPDF from 'jspdf'

export default function PledgeForm({ user, onPledged }) {
  const [pledged, setPledged] = useState(false)
  const [waterReduction, setWaterReduction] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handlePledge(e) {
    e.preventDefault()

    if (!waterReduction.trim()) {
      setError('Please enter a water reduction goal')
      return
    }

    setPledged(true)
    onPledged(true)
    generateCertificate()
  }

  function generateCertificate() {
    try {
      const pdfDoc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      })

      pdfDoc.setFontSize(28)
      pdfDoc.setTextColor(102, 126, 234)
      pdfDoc.text('🌊 Water Conservation Certificate', 150, 50, { align: 'center' })

      pdfDoc.setTextColor(0, 0, 0)
      pdfDoc.setFontSize(14)
      pdfDoc.text('This certifies that', 150, 90, { align: 'center' })

      pdfDoc.setFontSize(20)
      pdfDoc.setTextColor(102, 126, 234)
      pdfDoc.text(user.displayName || user.email, 150, 110, { align: 'center' })

      pdfDoc.setTextColor(0, 0, 0)
      pdfDoc.setFontSize(12)
      pdfDoc.text('has pledged to conserve water and committed to:', 150, 135, { align: 'center' })
      
      pdfDoc.setFontSize(11)
      const lines = pdfDoc.splitTextToSize(`"${waterReduction}"`, 200)
      pdfDoc.text(lines, 150, 155, { align: 'center' })

      pdfDoc.setFontSize(11)
      pdfDoc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 190, { align: 'center' })

      pdfDoc.setFontSize(9)
      pdfDoc.setTextColor(100, 100, 100)
      pdfDoc.text('Water Wise - Water Conservation Tips Portal | SDG 6: Clean Water and Sanitation', 150, 270, { align: 'center' })

      pdfDoc.save('water-conservation-certificate.pdf')
    } catch (err) {
      console.error('Error generating certificate:', err)
      setError('Certificate generated but download failed')
    }
  }

  if (pledged) {
    return (
      <div>
        <p className="success">✓ Thank you for pledging!</p>
        <p style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
          Your certificate has been downloaded. You're now part of the Water Wise conservation community! 🌊
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handlePledge}>
      {error && <p className="error">{error}</p>}
      <textarea
        placeholder="What will you do to conserve water? (e.g., 'I will reduce my shower time to 5 minutes daily')"
        value={waterReduction}
        onChange={e => setWaterReduction(e.target.value)}
        rows="3"
        required
      />
      <button type="submit" disabled={loading || !waterReduction.trim()}>
        {loading ? 'Processing...' : '✓ Pledge & Get Certificate'}
      </button>
    </form>
  )
}
