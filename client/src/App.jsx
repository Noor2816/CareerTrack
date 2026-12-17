import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import JobsSection from './JobsSection'
import LoginPage from './pages/Login.jsx'
import RegisterPage from './pages/Register.jsx'
import Profile from './pages/Profile.jsx'
import CareerGoals from './pages/CareerGoals.jsx'
import JobFitAnalysis from './pages/JobFitAnalysis.jsx'
import LearningRoadmap from './pages/LearningRoadmap.jsx'
import { useAuth } from './context/AuthContext.jsx'
import './App.css'

const API_BASE = 'http://localhost:5000/api/applications'
const STATUS_OPTIONS = ['Applied', 'Interview', 'Selected', 'Rejected']

function Navigation() {
  const location = useLocation()

  const links = [
    { path: '/', label: 'Dashboard' },
    { path: '/profile', label: 'My Profile' },
    { path: '/goals', label: 'Career Goals' },
    { path: '/job-fit', label: 'Job Fit Analysis' },
    { path: '/roadmap', label: 'Learning Roadmap' },
  ]

  return (
    <nav className="app-navigation">
      {links.map(link => (
        <Link
          key={link.path}
          to={link.path}
          className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}

function StatCard({ label, value, icon, description, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-card-top">
        <span className="stat-icon">{icon}</span>
        <span className="stat-description">{description}</span>
      </div>
      <h2 className="stat-value">{value}</h2>
      <p className="stat-label">{label}</p>
    </div>
  )
}

function HeaderSection({ total, onAddClick, user, onLogout }) {
  return (
    <header className="dashboard-header">
      <div className="brand">
        <div className="brand-icon">C</div>
        <div>
          <h1>CareerTrack</h1>
          <p className="tagline">Your career journey, organized.</p>
        </div>
      </div>

      <div className="header-right">
        <span className="application-count">
          {total} {total === 1 ? 'application' : 'applications'} tracked
        </span>
        <span>Hi, {user?.name || 'User'}</span>
        <button className="primary-btn header-add-btn" onClick={onAddClick}>
          + Add Application
        </button>
        <button className="secondary-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}

function ApplicationAnalytics({ applications }) {
  const total = applications.length

  const analytics = [
    { label: 'Applied', color: 'applied', icon: '📨' },
    { label: 'Interview', color: 'interview', icon: '💬' },
    { label: 'Selected', color: 'selected', icon: '🎉' },
    { label: 'Rejected', color: 'rejected', icon: '📋' }
  ]

  return (
    <section className="analytics-section">
      <div className="section-heading">
        <div>
          <h2>Application Analytics</h2>
          <p>Understand how your applications are progressing.</p>
        </div>
        <span className="analytics-total">{total} Total</span>
      </div>

      <div className="analytics-grid">
        {analytics.map(item => {
          const count = applications.filter(
            app => app.status === item.label
          ).length

          const percentage = total === 0
            ? 0
            : Math.round((count / total) * 100)

          return (
            <div className="analytics-card" key={item.label}>
              <div className="analytics-card-heading">
                <span className="analytics-icon">{item.icon}</span>
                <span>{item.label}</span>
              </div>

              <div className="analytics-numbers">
                <strong>{count}</strong>
                <span>{percentage}%</span>
              </div>

              <div className="progress-track">
                <div
                  className={`progress-fill ${item.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="analytics-caption">
                {count} of {total} applications
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function AddApplicationForm({ onSubmit, onCancel, isSubmitting }) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    if (!company.trim() || !role.trim()) return

    onSubmit({
      company: company.trim(),
      role: role.trim()
    })

    setCompany('')
    setRole('')
  }

  return (
    <section className="form-section">
      <div className="section-heading">
        <div>
          <h2>Add New Application</h2>
          <p>Keep track of a new job opportunity.</p>
        </div>
      </div>

      <form className="add-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Company Name
            <input
              type="text"
              placeholder="e.g. Google"
              value={company}
              onChange={e => setCompany(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </label>

          <label>
            Job Role
            <input
              type="text"
              placeholder="e.g. Software Developer"
              value={role}
              onChange={e => setRole(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </label>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="primary-btn"
            disabled={isSubmitting || !company.trim() || !role.trim()}
          >
            {isSubmitting ? 'Adding...' : 'Save Application'}
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}

function ApplicationTable({
  applications,
  onDelete,
  onStatusChange,
  isLoading,
  error,
  isDeleting,
  isUpdating,
  onRetry
}) {
  if (isLoading) {
    return (
      <section className="table-section">
        <p className="loading-msg">Loading your applications...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="table-section">
        <p className="error-msg">Unable to load applications: {error}</p>
        <button className="primary-btn" onClick={onRetry}>
          Try Again
        </button>
      </section>
    )
  }

  return (
    <section className="table-section">
      <div className="section-heading">
        <div>
          <h2>Your Applications</h2>
          <p>Manage and monitor all your job applications.</p>
        </div>
        <span className="table-count">{applications.length} Records</span>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Job Role</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-msg-row">
                  <div className="empty-state">
                    <span>📁</span>
                    <strong>No applications yet</strong>
                    <p>Add your first application to get started.</p>
                  </div>
                </td>
              </tr>
            ) : (
              applications.map(app => (
                <tr key={app._id}>
                  <td className="company-cell">{app.company}</td>
                  <td>{app.role}</td>
                  <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                  <td>
                    <select
                      className={`status-select status-${app.status.toLowerCase()}`}
                      value={app.status}
                      onChange={e => onStatusChange(app._id, e.target.value)}
                      disabled={isUpdating === app._id}
                    >
                      {STATUS_OPTIONS.map(status => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      type="button"
                      onClick={() => onDelete(app._id)}
                      disabled={isDeleting === app._id}
                    >
                      {isDeleting === app._id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}


function CareerProgressOverview({ token }) {
  const [progress, setProgress] = useState({
    profile: null,
    goal: null,
    tasks: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }

    const headers = { Authorization: `Bearer ${token}` }

    async function loadProgress() {
      const urls = [
        "http://localhost:5000/api/profile",
        "http://localhost:5000/api/goals",
        "http://localhost:5000/api/roadmap"
      ]

      try {
        const results = await Promise.allSettled(
          urls.map(url => fetch(url, { headers }))
        )

        const data = await Promise.all(results.map(async result => {
          if (result.status !== "fulfilled" || !result.value.ok) return null
          return result.value.json()
        }))

        setProgress({
          profile: data[0]?.profile || null,
          goal: data[1]?.goal || null,
          tasks: data[2]?.tasks || (Array.isArray(data[2]) ? data[2] : [])
        })
      } catch (error) {
        console.error("Career progress loading error:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProgress()
  }, [token])

  const profile = progress.profile
  const education = profile?.education || {}

  const fields = [
    profile?.fullName,
    profile?.phone,
    education.degree,
    education.fieldOfStudy,
    education.institution,
    education.graduationYear,
    profile?.skills?.length,
    profile?.projects?.length,
    profile?.certifications?.length,
    profile?.summary,
    profile?.interests?.length
  ]

  const completedFields = fields.filter(value =>
    typeof value === "number"
      ? value > 0
      : Boolean(String(value || "").trim())
  ).length

  const profilePercent = Math.round(completedFields / fields.length * 100)
  const completedTasks = progress.tasks.filter(
    task => task.status === "Completed"
  ).length

  const roadmapPercent = progress.tasks.length
    ? Math.round(completedTasks / progress.tasks.length * 100)
    : 0

  const goalSet = Boolean(progress.goal?.targetRole)

  return (
    <section className="career-progress-section">
      <div className="career-progress-title">
        <h3>Your Career Progress</h3>
        <p>A quick overview of your profile, goals, and learning.</p>
      </div>

      {loading ? (
        <p className="career-progress-loading">Loading your progress...</p>
      ) : (
        <div className="career-progress-grid">

          <article className="career-progress-card">
            <div className="career-progress-card-top">
              <span className="career-progress-icon">👤</span>
              <span className="career-progress-percent">{profilePercent}%</span>
            </div>
            <h4>Profile Completion</h4>
            <div className="career-progress-track">
              <div
                className="career-progress-fill profile-fill"
                style={{ width: `${profilePercent}%` }}
              />
            </div>
            <p>{completedFields} of {fields.length} profile details completed</p>
            <a href="/profile">Update profile →</a>
          </article>

          <article className="career-progress-card">
            <div className="career-progress-card-top">
              <span className="career-progress-icon">🎯</span>
              <span className={`career-goal-status ${goalSet ? "goal-complete" : ""}`}>
                {goalSet ? "Set" : "Not set"}
              </span>
            </div>
            <h4>Career Goal</h4>
            <strong className="career-goal-role">
              {goalSet ? progress.goal.targetRole : "Choose your target role"}
            </strong>
            <p>
              {goalSet
                ? progress.goal.preferredLocation || "Location not specified"
                : "Define a goal to guide your journey."}
            </p>
            <a href="/goals">
              {goalSet ? "View career goal →" : "Set career goal →"}
            </a>
          </article>

          <article className="career-progress-card">
            <div className="career-progress-card-top">
              <span className="career-progress-icon">📚</span>
              <span className="career-progress-percent">{roadmapPercent}%</span>
            </div>
            <h4>Learning Roadmap</h4>
            <div className="career-progress-track">
              <div
                className="career-progress-fill roadmap-fill"
                style={{ width: `${roadmapPercent}%` }}
              />
            </div>
            <p>{completedTasks} of {progress.tasks.length} learning tasks completed</p>
            <a href="/roadmap">View learning roadmap →</a>
          </article>

        </div>
      )}
    </section>
  )
}

function Dashboard() {
  const { token, user, logout } = useAuth()

  const [applications, setApplications] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAdding, setIsAdding] = useState(false)
  const [isDeleting, setIsDeleting] = useState(null)
  const [isUpdating, setIsUpdating] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  const authHeaders = {
    Authorization: `Bearer ${token}`
  }

  const fetchApplications = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(API_BASE, {
        headers: authHeaders
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`)
      }

      const data = await response.json()
      setApplications(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchApplications()
  }, [token])

  const handleAddApplication = async newApp => {
    setIsAdding(true)

    try {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          ...authHeaders,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newApp)
      })

      if (!response.ok) {
        const errData = await response.json()
        throw new Error(errData.message || 'Failed to add application')
      }

      const data = await response.json()
      setApplications(apps => [data.application, ...apps])
      setShowAddForm(false)
    } catch (err) {
      alert(`Error: ${err.message}`)
    } finally {
      setIsAdding(false)
    }
  }

  const handleStatusChange = async (id, newStatus) => {
    setIsUpdating(id)

    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: {
          ...authHeaders,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      })

      if (!response.ok) {
        const errData = await response.json()
        throw new Error(errData.message || 'Failed to update status')
      }

      const data = await response.json()

      setApplications(apps =>
        apps.map(app => app._id === id ? data.application : app)
      )
    } catch (err) {
      alert(`Error: ${err.message}`)
      fetchApplications()
    } finally {
      setIsUpdating(null)
    }
  }

  const handleDelete = async id => {
    if (!window.confirm('Are you sure you want to delete this application?')) {
      return
    }

    setIsDeleting(id)

    try {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
        headers: authHeaders
      })

      if (!response.ok) {
        const errData = await response.json()
        throw new Error(errData.message || 'Failed to delete application')
      }

      setApplications(apps => apps.filter(app => app._id !== id))
    } catch (err) {
      alert(`Error: ${err.message}`)
    } finally {
      setIsDeleting(null)
    }
  }

  const total = applications.length
  const interviews = applications.filter(app => app.status === 'Interview').length
  const selected = applications.filter(app => app.status === 'Selected').length
  const rejected = applications.filter(app => app.status === 'Rejected').length

  return (
    <div className="dashboard">
      <HeaderSection
        total={total}
        onAddClick={() => setShowAddForm(true)}
        user={user}
        onLogout={logout}
      />

      <Navigation />

      <main className="dashboard-content">
        <div className="welcome-section">
          <div>
            <p className="welcome-eyebrow">YOUR CAREER DASHBOARD</p>
            <h2>Welcome to your journey 👋</h2>
            <p>Stay organized and keep moving towards your career goals.</p>
          </div>
        </div>

        <CareerProgressOverview token={token} />

        <section className="stats-section">
          <StatCard label="Total Applications" value={total} icon="📂" description="All records" color="purple" />
          <StatCard label="Interviews" value={interviews} icon="💬" description="In progress" color="blue" />
          <StatCard label="Selected" value={selected} icon="🏆" description="Successful" color="green" />
          <StatCard label="Rejected" value={rejected} icon="📄" description="Not selected" color="orange" />
        </section>

        <ApplicationAnalytics applications={applications} />

        <JobsSection onTracked={fetchApplications} />

        {showAddForm && (
          <AddApplicationForm
            onSubmit={handleAddApplication}
            onCancel={() => setShowAddForm(false)}
            isSubmitting={isAdding}
          />
        )}

        <ApplicationTable
          applications={applications}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          isLoading={isLoading}
          error={error}
          isDeleting={isDeleting}
          isUpdating={isUpdating}
          onRetry={fetchApplications}
        />
      </main>

      <footer className="dashboard-footer">
        CareerTrack · Stay focused. Keep growing.
      </footer>
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()

  return isAuthenticated
    ? children
    : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth()

  return isAuthenticated
    ? <Navigate to="/" replace />
    : children
}

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={<PublicRoute><LoginPage /></PublicRoute>}
      />

      <Route
        path="/register"
        element={<PublicRoute><RegisterPage /></PublicRoute>}
      />

      <Route
        path="/"
        element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
      />

      <Route
        path="/profile"
        element={<ProtectedRoute><><HeaderSectionWrapper /><Profile /></></ProtectedRoute>}
      />

      <Route
        path="/goals"
        element={<ProtectedRoute><><HeaderSectionWrapper /><CareerGoals /></></ProtectedRoute>}
      />

      <Route
        path="/job-fit"
        element={<ProtectedRoute><><HeaderSectionWrapper /><JobFitAnalysis /></></ProtectedRoute>}
      />

      <Route
        path="/roadmap"
        element={<ProtectedRoute><><HeaderSectionWrapper /><LearningRoadmap /></></ProtectedRoute>}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function HeaderSectionWrapper() {
  const { user, logout } = useAuth()

  return (
    <>
      <header className="dashboard-header">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h1>CareerTrack</h1>
            <p className="tagline">Your career journey, organized.</p>
          </div>
        </div>
        <div className="header-right">
          <span>Hi, {user?.name || 'User'}</span>
          <button className="secondary-btn" onClick={logout}>Logout</button>
        </div>
      </header>
      <Navigation />
    </>
  )
}

export default App
