import React, { useState, useEffect } from 'react'

const STATIC_TIPS = [
  {
    id: 'tip-1',
    title: 'Fix Dripping Taps',
    category: 'Bathroom',
    content: 'A single dripping tap can waste up to 20 liters per day. Check and repair leaky taps immediately to save thousands of liters annually.',
    impact: 'Save up to 7,300 liters per year',
    difficulty: 'Easy',
  },
  {
    id: 'tip-2',
    title: 'Shorter Showers',
    category: 'Bathroom',
    content: 'Reduce shower time to 5 minutes. A typical shower uses 12.5 liters per minute, so shorter showers significantly reduce water consumption.',
    impact: 'Save 37.5 liters per shower',
    difficulty: 'Easy',
  },
  {
    id: 'tip-3',
    title: 'Turn Off Tap While Brushing',
    category: 'Bathroom',
    content: 'Turn off the tap while brushing your teeth. Leaving it running wastes about 8 liters of fresh water in just 2 minutes.',
    impact: 'Save 2,920 liters per year',
    difficulty: 'Easy',
  },
  {
    id: 'tip-4',
    title: 'Install Water-Efficient Toilets',
    category: 'Bathroom',
    content: 'Modern dual-flush toilets use 4.8 liters per flush compared to 11 liters in older models. This is one of the highest water-saving investments.',
    impact: 'Save 13,140 liters per year',
    difficulty: 'Hard',
  },
  {
    id: 'tip-5',
    title: 'Fill the Sink for Washing Dishes',
    category: 'Kitchen',
    content: 'Fill a sink with water for washing and another for rinsing instead of running water continuously. This can save up to 27 liters per wash.',
    impact: 'Save 27 liters per dishwashing session',
    difficulty: 'Easy',
  },
  {
    id: 'tip-6',
    title: 'Collect and Reuse Water',
    category: 'Kitchen',
    content: 'Collect water used for rinsing vegetables or cooling hot foods and use it for watering plants or cleaning.',
    impact: 'Save 1,000+ liters monthly',
    difficulty: 'Easy',
  },
  {
    id: 'tip-7',
    title: 'Use Full Loads in Washing Machine',
    category: 'Laundry',
    content: 'Always run washing machines with full loads. A full load uses the same amount of water as a partial load.',
    impact: 'Save 27 liters per wash',
    difficulty: 'Easy',
  },
  {
    id: 'tip-8',
    title: 'Install a Water Meter',
    category: 'Technology',
    content: 'Monitor your water usage with a smart meter to identify leaks and track consumption patterns in real-time.',
    impact: 'Awareness leads to 15% reduction',
    difficulty: 'Medium',
  },
  {
    id: 'tip-9',
    title: 'Water Plants at Night',
    category: 'Outdoor',
    content: 'Water outdoor plants during early morning or evening when temperatures are cooler to reduce evaporation.',
    impact: 'Save 50% of garden water',
    difficulty: 'Easy',
  },
  {
    id: 'tip-10',
    title: 'Choose Native Plants',
    category: 'Lifestyle',
    content: 'Plant drought-resistant and native species that require less water and are adapted to your local climate.',
    impact: 'Reduce outdoor watering by 50%',
    difficulty: 'Medium',
  },
]

export default function TipsPage({ user }) {
  const [tips, setTips] = useState(STATIC_TIPS)
  const [filteredTips, setFilteredTips] = useState(STATIC_TIPS)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set())

  const categories = [
    'all',
    'Bathroom',
    'Kitchen',
    'Laundry',
    'Outdoor',
    'Lifestyle',
    'Technology',
  ]

  useEffect(() => {
    // Load bookmarks from localStorage
    const saved = localStorage.getItem('bookmarkedTips')
    if (saved) {
      setBookmarkedIds(new Set(JSON.parse(saved)))
    }
  }, [])

  const filterTips = (tipsToFilter, category, search) => {
    let filtered = tipsToFilter

    if (category !== 'all') {
      filtered = filtered.filter((tip) => tip.category === category)
    }

    if (search.trim()) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(
        (tip) =>
          tip.title.toLowerCase().includes(searchLower) ||
          tip.content.toLowerCase().includes(searchLower)
      )
    }

    setFilteredTips(filtered)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    filterTips(tips, category, searchTerm)
  }

  const handleSearch = (value) => {
    setSearchTerm(value)
    filterTips(tips, selectedCategory, value)
  }

  const handleBookmarkToggle = (tipId) => {
    const newBookmarked = new Set(bookmarkedIds)
    if (newBookmarked.has(tipId)) {
      newBookmarked.delete(tipId)
    } else {
      newBookmarked.add(tipId)
    }
    setBookmarkedIds(newBookmarked)
    // Save to localStorage
    localStorage.setItem('bookmarkedTips', JSON.stringify(Array.from(newBookmarked)))
  }

  return (
    <div className="container page-container">
      <div className="page-header">
        <h1>💧 Water Conservation Tips</h1>
        <p>Discover practical ways to save water in your daily life</p>
      </div>

      {/* Search and Filter */}
      <div className="tips-controls">
        <input
          type="text"
          placeholder="🔍 Search tips..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-input"
        />

        <div className="category-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tips Display */}
      {loading ? (
        <div className="loading">Loading tips...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : filteredTips.length === 0 ? (
        <div className="empty-state">
          <p>📭 No tips found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="tips-grid">
          {filteredTips.map((tip) => (
            <div key={tip.id} className="tip-card">
              <div className="tip-card-header">
                <h3>{tip.title}</h3>
                <button
                  className={`bookmark-icon ${bookmarkedIds.has(tip.id) ? 'bookmarked' : ''}`}
                  onClick={() => handleBookmarkToggle(tip.id)}
                  title={bookmarkedIds.has(tip.id) ? 'Remove bookmark' : 'Add bookmark'}
                >
                  {bookmarkedIds.has(tip.id) ? '🔖' : '🔗'}
                </button>
              </div>

              {tip.category && (
                <span className="tip-category">{tip.category}</span>
              )}

              <p className="tip-content">{tip.content}</p>

              {tip.impact && (
                <div className="tip-impact">
                  <strong>💚 Impact:</strong> {tip.impact}
                </div>
              )}

              {tip.difficulty && (
                <div className="tip-difficulty">
                  <span className={`difficulty ${tip.difficulty.toLowerCase()}`}>
                    Difficulty: {tip.difficulty}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      {!loading && (
        <div className="tips-stats">
          <p>
            Showing <strong>{filteredTips.length}</strong> of{' '}
            <strong>{tips.length}</strong> tips
            {bookmarkedIds.size > 0 && (
              <>
                {' '}
                | <strong>{bookmarkedIds.size}</strong> bookmarked
              </>
            )}
          </p>
        </div>
      )}
    </div>
  )
}
