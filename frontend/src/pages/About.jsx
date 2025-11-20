import React from 'react'

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>Water Wise</h1>
          <p className="hero-subtitle">Empowering Global Water Conservation</p>
          <p className="hero-description">
            Join the movement to achieve UN Sustainable Development Goal 6: Clean Water and Sanitation
          </p>
        </div>
      </section>

      <div className="container">
        {/* Mission Section */}
        <section className="mission-section">
          <div className="section-wrapper">
            <h2>Our Mission</h2>
            <p>
              Water Wise is a digital platform dedicated to promoting sustainable water consumption and conservation practices. 
              We believe that through education, engagement, and community action, we can make a significant impact on global water security.
            </p>
          </div>
        </section>

        {/* SDG 6 Overview */}
        <section className="sdg-overview">
          <div className="section-wrapper">
            <div className="sdg-header-box">
              <h2>UN Sustainable Development Goal 6</h2>
              <p className="sdg-goal">Clean Water and Sanitation</p>
              <div className="sdg-quote">
                "Ensure availability and sustainable management of water and sanitation for all"
              </div>
            </div>
          </div>
        </section>

        {/* Key Targets */}
        <section className="targets-section">
          <div className="section-wrapper">
            <h2>Key Targets</h2>
            <div className="targets-container">
              <div className="target-item">
                <span className="target-number">6.1</span>
                <h3>Safe Drinking Water</h3>
                <p>Universal and equitable access to safe and affordable drinking water for all</p>
              </div>

              <div className="target-item">
                <span className="target-number">6.2</span>
                <h3>Sanitation & Hygiene</h3>
                <p>Adequate sanitation and hygiene for all and end open defecation</p>
              </div>

              <div className="target-item">
                <span className="target-number">6.3</span>
                <h3>Reduce Pollution</h3>
                <p>Reduce pollution and decrease untreated wastewater by half</p>
              </div>

              <div className="target-item">
                <span className="target-number">6.4</span>
                <h3>Water Resources</h3>
                <p>Increase water-use efficiency and reduce water scarcity</p>
              </div>

              <div className="target-item">
                <span className="target-number">6.5</span>
                <h3>Protect Ecosystems</h3>
                <p>Protect and restore water-related ecosystems</p>
              </div>

              <div className="target-item">
                <span className="target-number">6.6</span>
                <h3>Water Cooperation</h3>
                <p>Support water and sanitation-related activities and programs</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why This Matters */}
        <section className="why-matters">
          <div className="section-wrapper">
            <h2>Why Water Conservation Matters</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">2B</div>
                <p>People lack safely managed drinking water</p>
              </div>

              <div className="stat-card">
                <div className="stat-number">3.6B</div>
                <p>People lack safely managed sanitation services</p>
              </div>

              <div className="stat-card">
                <div className="stat-number">258M</div>
                <p>Children out of school due to lack of WASH facilities</p>
              </div>

              <div className="stat-card">
                <div className="stat-number">2B+</div>
                <p>People affected by water stress annually</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Platform */}
        <section className="platform-section">
          <div className="section-wrapper">
            <h2>What We Offer</h2>
            <div className="features-list">
              <div className="feature-row">
                <div className="feature">
                  <div className="feature-number">1</div>
                  <h3>Learn</h3>
                  <p>Discover daily water conservation tips and best practices to reduce water waste</p>
                </div>

                <div className="feature">
                  <div className="feature-number">2</div>
                  <h3>Assess</h3>
                  <p>Test your knowledge with our interactive water conservation quiz</p>
                </div>
              </div>

              <div className="feature-row">
                <div className="feature">
                  <div className="feature-number">3</div>
                  <h3>Commit</h3>
                  <p>Make a pledge and receive a certificate of your commitment</p>
                </div>

                <div className="feature">
                  <div className="feature-number">4</div>
                  <h3>Grow</h3>
                  <p>Receive personalized AI reminders to stay motivated and on track</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Resources */}
        <section className="resources-section">
          <div className="section-wrapper">
            <h2>Learn More</h2>
            <div className="resources-grid">
              <a href="https://www.un.org/sustainabledevelopment/water-and-sanitation/" 
                 target="_blank" rel="noopener noreferrer" className="resource-card">
                <h4>UN SDG 6</h4>
                <p>Official UN Sustainable Development Goal 6</p>
              </a>

              <a href="https://www.unwater.org/" 
                 target="_blank" rel="noopener noreferrer" className="resource-card">
                <h4>UN-Water</h4>
                <p>Coordinated response to water challenges</p>
              </a>

              <a href="https://www.worldwildlife.org/initiatives/freshwater" 
                 target="_blank" rel="noopener noreferrer" className="resource-card">
                <h4>WWF Freshwater</h4>
                <p>Global freshwater conservation initiatives</p>
              </a>

              <a href="https://www.waterfootprint.org/" 
                 target="_blank" rel="noopener noreferrer" className="resource-card">
                <h4>Water Footprint</h4>
                <p>Understanding water usage and impact</p>
              </a>
            </div>
          </div>
        </section>

        {/* SDG 6 Important Links */}
        <section className="sdg-links-section">
          <div className="section-wrapper">
            <h2>SDG 6 Important Resources</h2>
            <p className="section-intro">Access comprehensive information about Clean Water and Sanitation initiatives worldwide:</p>
            
            <div className="sdg-links-grid">
              <div className="sdg-link-card">
                <h3>Official SDG 6 Portal</h3>
                <a href="https://sdgs.un.org/goals/goal6" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   sdgs.un.org/goals/goal6
                </a>
                <p>Comprehensive UN information on SDG 6 targets, indicators, and progress</p>
              </div>

              <div className="sdg-link-card">
                <h3>UN Sustainable Development Report</h3>
                <a href="https://unstats.un.org/sdgs/" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   unstats.un.org/sdgs
                </a>
                <p>Global and regional SDG data and statistics</p>
              </div>

              <div className="sdg-link-card">
                <h3>WHO Water Sanitation Health</h3>
                <a href="https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   who.int - WASH
                </a>
                <p>World Health Organization water, sanitation and hygiene programs</p>
              </div>

              <div className="sdg-link-card">
                <h3>UNICEF Water & Sanitation</h3>
                <a href="https://www.unicef.org/water-sanitation-hygiene" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   unicef.org/WASH
                </a>
                <p>UNICEF initiatives for water access and sanitation for children</p>
              </div>

              <div className="sdg-link-card">
                <h3>Global Water Partnership</h3>
                <a href="https://www.globalwaterpartnership.org/" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   globalwaterpartnership.org
                </a>
                <p>Integrated water resource management and SDG alignment</p>
              </div>

              <div className="sdg-link-card">
                <h3>World Bank Water Resources</h3>
                <a href="https://www.worldbank.org/en/topic/water" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   worldbank.org/water
                </a>
                <p>World Bank projects and financing for water and sanitation</p>
              </div>

              <div className="sdg-link-card">
                <h3>WBCSD Water Program</h3>
                <a href="https://www.wbcsd.org/Programs/Water-and-Ocean/Water" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   wbcsd.org - Water Program
                </a>
                <p>World Business Council for Sustainable Development water initiatives</p>
              </div>

              <div className="sdg-link-card">
                <h3>Nature Conservancy Water</h3>
                <a href="https://www.nature.org/en-us/what-we-do/our-priorities/protect-water/" 
                   target="_blank" rel="noopener noreferrer" className="sdg-link">
                   nature.org - Water Protection
                </a>
                <p>Conservation projects focusing on clean water access</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
