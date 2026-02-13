import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Bookings.css'

interface Booking {
  id: string
  clientName: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  status: 'confirmed' | 'pending' | 'completed'
  notes: string
}

function BookingsPage() {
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
      notes: 'Regular haircut',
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
      notes: 'Swedish massage',
    },
    {
      id: '3',
      clientName: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1 (555) 345-6789',
      service: 'Consultation',
      date: '2024-01-17',
      time: '3:30 PM',
      status: 'confirmed',
      notes: 'Business consultation',
    },
  ])

  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredBookings = bookings.filter((booking) => {
    const matchesFilter = filter === 'all' || booking.status === filter
    const matchesSearch =
      booking.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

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

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      setBookings(bookings.filter((b) => b.id !== id))
    }
  }

  return (
    <main className="bookings-page">
      <div className="bookings-container">
        <div className="page-header">
          <div>
            <h1>Bookings Management</h1>
            <p>View and manage all your client bookings</p>
          </div>
          <Link to="/bookings/new" className="btn btn-primary">
            + New Booking
          </Link>
        </div>

        {/* Filters and Search */}
        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by client name, email, or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({bookings.length})
            </button>
            <button
              className={`filter-btn ${filter === 'confirmed' ? 'active' : ''}`}
              onClick={() => setFilter('confirmed')}
            >
              Confirmed ({bookings.filter((b) => b.status === 'confirmed').length})
            </button>
            <button
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending ({bookings.filter((b) => b.status === 'pending').length})
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({bookings.filter((b) => b.status === 'completed').length})
            </button>
          </div>
        </div>

        {/* Bookings List */}
        {filteredBookings.length > 0 ? (
          <div className="bookings-list">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <div>
                    <h3>{booking.clientName}</h3>
                    <p className="booking-service">{booking.service}</p>
                  </div>
                  <span className={`status-badge ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>

                <div className="booking-details">
                  <div className="detail-item">
                    <span className="detail-label">📧 Email:</span>
                    <span className="detail-value">{booking.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">📱 Phone:</span>
                    <span className="detail-value">{booking.phone}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">📅 Date & Time:</span>
                    <span className="detail-value">
                      {booking.date} at {booking.time}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">📝 Notes:</span>
                    <span className="detail-value">{booking.notes}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  <button className="action-btn edit">✏️ Edit</button>
                  <button className="action-btn confirm">✅ Confirm</button>
                  <button
                    className="action-btn delete"
                    onClick={() => handleDelete(booking.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>📭 No bookings found</p>
            <Link to="/bookings/new" className="btn btn-primary">
              Create your first booking
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}

export default BookingsPage
