import { useState } from 'react'
import '../styles/Settings.css'

function SettingsPage() {
  const [settings, setSettings] = useState({
    businessName: 'My Service Business',
    email: 'business@example.com',
    phone: '+1 (555) 123-4567',
    timezone: 'UTC-5',
    language: 'English',
    notifications: true,
    emailReminders: true,
    twoFactor: false,
  })

  const [saved, setSaved] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked

    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSaved(false)
  }

  const handleSave = () => {
    // Simulate saving
    setTimeout(() => {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 500)
  }

  return (
    <main className="settings-page">
      <div className="settings-container">
        <div className="settings-header">
          <h1>Settings</h1>
          <p>Manage your account and preferences</p>
        </div>

        {saved && <div className="success-message">✅ Settings saved successfully!</div>}

        <div className="settings-grid">
          {/* Business Settings */}
          <section className="settings-section">
            <h2>Business Information</h2>
            <div className="form-group">
              <label htmlFor="businessName">Business Name</label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                value={settings.businessName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
              />
            </div>
          </section>

          {/* Preferences */}
          <section className="settings-section">
            <h2>Preferences</h2>
            <div className="form-group">
              <label htmlFor="timezone">Timezone</label>
              <select id="timezone" name="timezone" value={settings.timezone} onChange={handleChange}>
                <option value="UTC-8">Pacific Time (UTC-8)</option>
                <option value="UTC-6">Central Time (UTC-6)</option>
                <option value="UTC-5">Eastern Time (UTC-5)</option>
                <option value="UTC">UTC</option>
                <option value="UTC+1">Central European Time (UTC+1)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="language">Language</label>
              <select id="language" name="language" value={settings.language} onChange={handleChange}>
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
              </select>
            </div>
          </section>

          {/* Notifications */}
          <section className="settings-section">
            <h2>Notifications</h2>
            <div className="checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="notifications"
                  checked={settings.notifications}
                  onChange={handleChange}
                />
                Enable notifications
              </label>
              <p className="help-text">Receive notifications about new bookings and updates</p>
            </div>

            <div className="checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="emailReminders"
                  checked={settings.emailReminders}
                  onChange={handleChange}
                />
                Email reminders
              </label>
              <p className="help-text">Receive email reminders for upcoming bookings</p>
            </div>
          </section>

          {/* Security */}
          <section className="settings-section">
            <h2>Security</h2>
            <div className="checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="twoFactor"
                  checked={settings.twoFactor}
                  onChange={handleChange}
                />
                Two-factor authentication
              </label>
              <p className="help-text">Add an extra layer of security to your account</p>
            </div>

            <button className="btn btn-secondary">Change Password</button>
          </section>

          {/* Danger Zone */}
          <section className="settings-section danger-zone">
            <h2>Danger Zone</h2>
            <p>These actions cannot be undone. Please proceed with caution.</p>
            <button className="btn btn-danger">Delete Account</button>
          </section>
        </div>

        <div className="settings-actions">
          <button className="btn btn-secondary">Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </main>
  )
}

export default SettingsPage
