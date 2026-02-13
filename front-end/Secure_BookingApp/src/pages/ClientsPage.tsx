import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Clients.css'

interface Client {
  id: string
  name: string
  email: string
  phone: string
  serviceType: string
  totalBookings: number
  lastBooking: string
  joinDate: string
}

function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 (555) 123-4567',
      serviceType: 'Haircut',
      totalBookings: 5,
      lastBooking: '2024-01-15',
      joinDate: '2023-12-01',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+1 (555) 234-5678',
      serviceType: 'Massage',
      totalBookings: 3,
      lastBooking: '2024-01-16',
      joinDate: '2023-12-10',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1 (555) 345-6789',
      serviceType: 'Consultation',
      totalBookings: 8,
      lastBooking: '2024-01-17',
      joinDate: '2023-11-15',
    },
  ])

  const [searchTerm, setSearchTerm] = useState('')

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.phone.includes(searchTerm)
  )

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      setClients(clients.filter((c) => c.id !== id))
    }
  }

  return (
    <main className="clients-page">
      <div className="clients-container">
        <div className="page-header">
          <div>
            <h1>Client Management</h1>
            <p>View and manage all your clients</p>
          </div>
          <Link to="/clients/new" className="btn btn-primary">
            + Add Client
          </Link>
        </div>

        {/* Search */}
        <div className="search-section">
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Clients Grid */}
        {filteredClients.length > 0 ? (
          <div className="clients-grid">
            {filteredClients.map((client) => (
              <div key={client.id} className="client-card">
                <div className="client-header">
                  <div className="client-avatar">{client.name.charAt(0)}</div>
                  <div className="client-info">
                    <h3>{client.name}</h3>
                    <p className="client-service">{client.serviceType}</p>
                  </div>
                </div>

                <div className="client-details">
                  <div className="detail">
                    <span className="detail-label">📧</span>
                    <span className="detail-value">{client.email}</span>
                  </div>
                  <div className="detail">
                    <span className="detail-label">📱</span>
                    <span className="detail-value">{client.phone}</span>
                  </div>
                  <div className="detail">
                    <span className="detail-label">📅</span>
                    <span className="detail-value">Joined {client.joinDate}</span>
                  </div>
                </div>

                <div className="client-stats">
                  <div className="stat">
                    <span className="stat-number">{client.totalBookings}</span>
                    <span className="stat-label">Total Bookings</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Last Booking</span>
                    <span className="stat-value">{client.lastBooking}</span>
                  </div>
                </div>

                <div className="client-actions">
                  <button className="action-btn view">👁️ View</button>
                  <button className="action-btn edit">✏️ Edit</button>
                  <button className="action-btn delete" onClick={() => handleDelete(client.id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>📭 No clients found</p>
            <Link to="/clients/new" className="btn btn-primary">
              Add your first client
            </Link>
          </div>
        )}

        {/* Stats */}
        <div className="clients-stats">
          <div className="stat-box">
            <h3>Total Clients</h3>
            <p className="stat-number">{clients.length}</p>
          </div>
          <div className="stat-box">
            <h3>Total Bookings</h3>
            <p className="stat-number">{clients.reduce((sum, c) => sum + c.totalBookings, 0)}</p>
          </div>
          <div className="stat-box">
            <h3>Avg Bookings/Client</h3>
            <p className="stat-number">
              {(clients.reduce((sum, c) => sum + c.totalBookings, 0) / clients.length).toFixed(1)}
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ClientsPage
