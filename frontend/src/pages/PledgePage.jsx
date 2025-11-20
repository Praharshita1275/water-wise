import React, { useState } from 'react'
import jsPDF from 'jspdf'

export default function PledgePage({ user }) {
  const [formData, setFormData] = useState({
    waterReductionGoal: '',
    specificActions: '',
    duration: '30',
    motivation: '',
  })
  const [pledged, setPledged] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmitPledge = (e) => {
    e.preventDefault()

    if (!formData.waterReductionGoal.trim()) {
      setError('Please enter your water reduction goal.')
      return
    }

    if (!formData.specificActions.trim()) {
      setError('Please describe specific actions you will take.')
      return
    }

    setError('')
    setPledged(true)
    generatePledgeCertificate()
  }

  const generatePledgeCertificate = () => {
    const doc = new jsPDF('landscape', 'mm', 'a4')

    // Beautiful gradient-like background
    doc.setFillColor(102, 126, 234)
    doc.rect(0, 0, 297, 210, 'F')

    // Decorative borders
    doc.setDrawColor(255, 255, 255)
    doc.setLineWidth(3)
    doc.rect(10, 10, 277, 190)
    doc.setLineWidth(1)
    doc.rect(15, 15, 267, 180)

    // Title
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(32)
    doc.setTextColor(255, 255, 255)
    doc.text('WATER CONSERVATION PLEDGE', 148.5, 45, { align: 'center' })

    // Decorative line
    doc.setDrawColor(255, 255, 255)
    doc.setLineWidth(1)
    doc.line(50, 52, 247, 52)

    // User name
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    doc.text('This pledge is made by:', 30, 65)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(16)
    doc.text(user.displayName || user.email.split('@')[0], 148.5, 73, { align: 'center' })

    // Content
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)

    doc.text('Goal:', 30, 88)
    doc.setFont('helvetica', 'italic')
    const goalLines = doc.splitTextToSize(formData.waterReductionGoal, 160)
    doc.text(goalLines, 40, 95)

    const currentY = 95 + goalLines.length * 5
    doc.setFont('helvetica', 'normal')
    doc.text('Specific Actions:', 30, currentY + 5)
    doc.setFont('helvetica', 'italic')
    const actionLines = doc.splitTextToSize(formData.specificActions, 160)
    doc.text(actionLines, 40, currentY + 12)

    const finalY = currentY + 12 + actionLines.length * 5

    // Commitment statement
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(240, 240, 255)
    const commitmentLines = doc.splitTextToSize(
      `I commit to this water conservation pledge for ${formData.duration} days, starting today.`,
      160
    )
    doc.text(commitmentLines, 40, finalY + 8)

    // Date
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    doc.text(`Pledged on: ${today}`, 30, finalY + 18)

    // Footer
    doc.setFont('helvetica', 'italic')
    doc.setFontSize(8)
    doc.setTextColor(200, 200, 255)
    doc.text('🌊 Every drop counts! Join the Water Wise movement.', 148.5, 195, {
      align: 'center',
    })

    doc.save(`Water_Conservation_Pledge_${Date.now()}.pdf`)
  }

  return (
    <div className="container page-container">
      <div className="page-header">
        <h1>✋ Water Saver Pledge</h1>
        <p>Commit to water conservation and make a difference</p>
      </div>

      <div className="pledge-container">
        {pledged ? (
          <div className="pledge-success">
            <h2>✅ Pledge Created Successfully!</h2>
            <p>Your certificate has been downloaded. Thank you for committing to water conservation! 🌊</p>
            <button onClick={() => setPledged(false)} className="btn-retake">
              Make Another Pledge
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitPledge} className="pledge-form">
            <div className="form-section">
              <h3>Make Your Pledge</h3>
              <p className="form-description">
                Join thousands of people committed to water conservation. Make your pledge today!
              </p>

              {error && <div className="error">{error}</div>}

              <div className="form-group">
                <label htmlFor="waterReductionGoal">
                  🎯 What is your water reduction goal?*
                </label>
                <textarea
                  id="waterReductionGoal"
                  name="waterReductionGoal"
                  value={formData.waterReductionGoal}
                  onChange={handleInputChange}
                  placeholder="e.g., Reduce my daily water usage by 20% through shorter showers and fixing leaks"
                  rows="3"
                  required
                />
                <small>Be specific about what you want to achieve</small>
              </div>

              <div className="form-group">
                <label htmlFor="specificActions">
                  💡 What specific actions will you take?*
                </label>
                <textarea
                  id="specificActions"
                  name="specificActions"
                  value={formData.specificActions}
                  onChange={handleInputChange}
                  placeholder="e.g., Install low-flow showerheads, fix any leaks within a week, turn off tap while brushing teeth"
                  rows="4"
                  required
                />
                <small>List the concrete steps you'll take to achieve your goal</small>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="duration">⏱️ Commitment Duration</label>
                  <select
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                  >
                    <option value="7">1 Week (7 days)</option>
                    <option value="14">2 Weeks (14 days)</option>
                    <option value="30">1 Month (30 days)</option>
                    <option value="60">2 Months (60 days)</option>
                    <option value="90">3 Months (90 days)</option>
                    <option value="365">1 Year (365 days)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="motivation">💭 What motivates you? (Optional)</label>
                <textarea
                  id="motivation"
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleInputChange}
                  placeholder="Share what inspires you to save water..."
                  rows="2"
                />
              </div>

              <button type="submit" className="btn-pledge">
                ✋ Make My Pledge & Get Certificate
              </button>
            </div>

            <div className="pledge-info">
              <h4>💚 Why Make a Pledge?</h4>
              <ul>
                <li>Create accountability for your water conservation efforts</li>
                <li>Get a certificate to recognize your commitment</li>
                <li>Join a global community of water savers</li>
                <li>Make a real impact on SDG 6 goals</li>
                <li>Inspire others to take action</li>
              </ul>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
