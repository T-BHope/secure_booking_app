import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/Dashboard.css'

interface Booking {
  id: string
  clientName: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  status: 'confirmed' | 'pending' | 'completed'
}

function DashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: '1',
      clientName: 'John Doe',
      email: 'john@example.com',
      phone: '+1 (555) 123-4567',
      service: 'Haircut',
      date: '2024-01-15',
      time: '10:00 AM',
      status: 'confirmed',
    },
    {
      id: '2',
      clientName: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1 (555) 234-5678',
      service: 'Massage',
      date: '2024-01-16',
      time: '2:00 PM',
      status: 'pending',
    },
  ])
  const [user, setUser] = useState<any>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      navigate('/login')
    } else {
      setUser(JSON.parse(userData))
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'status-confirmed'
      case 'pending':
        return 'status-pending'
      case 'completed':
        return 'status-completed'
      default:
        return ''
    }
  }

  if (!user) {
    return <div className="loading">Loading...</div>
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-header">
            <h3>Menu</h3>
          </div>
          <nav className="sidebar-nav">
            <Link to="/dashboard" className="nav-item active">
              📊 Dashboard
            </Link>
            <Link to="/bookings" className="nav-item">
              📅 Bookings
            </Link>
            <Link to="/clients" className="nav-item">
              👥 Clients
            </Link>
            <Link to="/services" className="nav-item">
              🛠️ Services
            </Link>
            <Link to="/settings" className="nav-item">
              ⚙️ Settings
            </Link>
          </nav>
          <button onClick={handleLogout} className="btn btn-logout">
            🚪 Logout
          </button>
        </aside>

        {/* Main Content */}
        <div className="dashboard-content">
          {/* Header */}
          <div className="dashboard-header">
            <div>
              <h1>Welcome, {user.businessName || user.email}</h1>
              <p>Manage your bookings and clients securely</p>
            </div>
            <Link to="/bookings/new" className="btn btn-primary">
              + New Booking
            </Link>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <h3>Total Bookings</h3>
                <p className="stat-number">{bookings.length}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <h3>Confirmed</h3>
                <p className="stat-number">{bookings.filter(b => b.status === 'confirmed').length}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⏳</div>
              <div className="stat-content">
                <h3>Pending</h3>
                <p className="stat-number">{bookings.filter(b => b.status === 'pending').length}</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3>Unique Clients</h3>
                <p className="stat-number">{new Set(bookings.map(b => b.clientName)).size}</p>
              </div>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bookings-section">
            <div className="section-header">
              <h2>Recent Bookings</h2>
              <Link to="/bookings" className="view-all">
                View All →
              </Link>
            </div>

            <div className="bookings-table-wrapper">
              <table className="bookings-table">
                <thead>
                  <tr>
                    <th>Client Name</th>
                    <th>Email</th>
                    <th>Service</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="client-name">{booking.clientName}</td>
                      <td>{booking.email}</td>
                      <td>{booking.service}</td>
                      <td>
                        {booking.date} at {booking.time}
                      </td>
                      <td>
                        <span className={`status-badge ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="actions">
                        <button className="action-btn edit">✏️</button>
                        <button className="action-btn delete">🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Security Info */}
          <div className="security-info">
            <h3>🔒 Security Features</h3>
            <ul>
              <li>✓ All data is encrypted in transit and at rest</li>
              <li>✓ Regular security audits and updates</li>
              <li>✓ GDPR compliant data handling</li>
              <li>✓ Secure password storage with hashing</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}

export default DashboardPage
