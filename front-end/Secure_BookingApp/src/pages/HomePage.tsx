import { Link } from 'react-router-dom'
import '../styles/HomePage.css'

function HomePage() {
  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Secure Booking System</h1>
          <p>Professional service booking made simple and secure</p>
          <div className="hero-buttons">
            <Link to="/bookings" className="btn btn-primary">
              Make a Booking
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <p>Everything you need to manage bookings securely and efficiently</p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Safe</h3>
            <p>Your data is protected with industry-standard encryption and security protocols</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Easy Scheduling</h3>
            <p>Simple and intuitive booking interface for hassle-free appointment scheduling</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>Client Management</h3>
            <p>Efficiently manage client information and booking history in one place</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Analytics Ready</h3>
            <p>Built-in foundation for future analytics and business insights</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Payment Ready</h3>
            <p>Scalable architecture ready for payment system integration</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Scalable</h3>
            <p>Designed to grow with your business needs</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join businesses that trust us with their booking management</p>
        <Link to="/register" className="btn btn-primary btn-large">
          Create Your Account
        </Link>
      </section>
    </main>
  )
}

export default HomePage
