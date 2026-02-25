import '../styles/About.css'

function AboutPage() {
  return (
    <main className="about-page">
      <div className="about-container">
        {/* Hero Section */}
        <section className="about-hero">
          <h1>About Secure Booking System</h1>
          <p>Professional, secure, and scalable booking management for service-based businesses</p>
        </ section>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              We believe that every service-based business deserves access to professional, secure booking
              management tools. Our mission is to provide an affordable, easy-to-use platform that prioritizes
              data security and client privacy while enabling businesses to scale efficiently.
            </p>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <h3>Enterprise Security</h3>
              <p>Industry-standard encryption, secure authentication, and GDPR compliance</p>
            </div>
            <div className="feature">
              <div className="feature-icon">📅</div>
              <h3>Smart Scheduling</h3>
              <p>Intuitive calendar interface with automated conflict detection</p>
            </div>
            <div className="feature">
              <div className="feature-icon">👥</div>
              <h3>Client Management</h3>
              <p>Comprehensive client profiles with booking history and preferences</p>
            </div>
            <div className="feature">
              <div className="feature-icon">📊</div>
              <h3>Analytics Ready</h3>
              <p>Built-in foundation for business insights and performance tracking</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💳</div>
              <h3>Payment Integration</h3>
              <p>Scalable architecture ready for payment gateway integration</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🚀</div>
              <h3>Scalable Design</h3>
              <p>Grows with your business from startup to enterprise</p>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="security-section">
          <h2>Security & Compliance</h2>
          <div className="security-grid">
            <div className="security-item">
              <h3>🔐 Data Encryption</h3>
              <p>All data is encrypted in transit (TLS/SSL) and at rest using industry-standard algorithms</p>
            </div>
            <div className="security-item">
              <h3>🛡️ Authentication</h3>
              <p>Secure password hashing, session management, and optional two-factor authentication</p>
            </div>
            <div className="security-item">
              <h3>📋 GDPR Compliance</h3>
              <p>Full compliance with GDPR regulations for data protection and privacy</p>
            </div>
            <div className="security-item">
              <h3>🔍 Regular Audits</h3>
              <p>Continuous security monitoring and regular third-party security audits</p>
            </div>
            <div className="security-item">
              <h3>🚨 Incident Response</h3>
              <p>24/7 monitoring with rapid incident response protocols</p>
            </div>
            <div className="security-item">
              <h3>📝 Audit Logs</h3>
              <p>Complete audit trails for all system activities and data access</p>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="tech-section">
          <h2>Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <h3>Frontend</h3>
              <ul>
                <li>React 19 with TypeScript</li>
                <li>React Router for navigation</li>
                <li>Modern CSS with responsive design</li>
              </ul>
            </div>
            <div className="tech-item">
              <h3>Backend</h3>
              <ul>
                <li>Node.js/Express (scalable)</li>
                <li>RESTful API architecture</li>
                <li>JWT authentication</li>
              </ul>
            </div>
            <div className="tech-item">
              <h3>Database</h3>
              <ul>
                <li>PostgreSQL for data integrity</li>
                <li>Encrypted data storage</li>
                <li>Regular backups</li>
              </ul>
            </div>
            <div className="tech-item">
              <h3>Infrastructure</h3>
              <ul>
                <li>Cloud-based deployment</li>
                <li>Auto-scaling capabilities</li>
                <li>99.9% uptime SLA</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Roadmap Section */}
        <section className="roadmap-section">
          <h2>Future Roadmap</h2>
          <div className="roadmap-items">
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 1</div>
              <h3>Core Features</h3>
              <p>✓ Booking management, client profiles, authentication</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 2</div>
              <h3>Payment Integration</h3>
              <p>Stripe, PayPal, and other payment gateway integration</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 3</div>
              <h3>Analytics & Reporting</h3>
              <p>Advanced analytics, business insights, and reporting tools</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 4</div>
              <h3>Mobile Apps</h3>
              <p>Native iOS and Android applications</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 5</div>
              <h3>AI Features</h3>
              <p>AI-powered scheduling, recommendations, and automation</p>
            </div>
            <div className="roadmap-item">
              <div className="roadmap-phase">Phase 6</div>
              <h3>Enterprise Suite</h3>
              <p>Multi-location management, team collaboration, advanced permissions</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta">
          <h2>Ready to Secure Your Bookings?</h2>
          <p>Join businesses that trust us with their booking management</p>
          <a href="/register" className="btn btn-primary btn-large">
            Get Started Today
          </a>
        </section>
      </div>
    </main>
  )
}

export default AboutPage
