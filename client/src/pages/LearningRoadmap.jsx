import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './LearningRoadmap.css'

const API = 'http://localhost:5000/api/roadmap'

function LearningRoadmap() {
  const { token } = useAuth()

  const [tasks, setTasks] = useState([])
  const [skill, setSkill] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const completed = tasks.filter(task => task.status === 'Completed').length
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0

  async function loadTasks() {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(API, {
        headers: { Authorization: `Bearer ${token}` }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load roadmap.')
      }

      setTasks(data.tasks || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) loadTasks()
  }, [token])

  async function addTask(event) {
    event.preventDefault()

    if (!skill.trim()) return

    try {
      setSaving(true)
      setError('')
      setMessage('')

      const response = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ skill: skill.trim() })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add skill.')
      }

      setSkill('')
      setMessage(data.message)
      await loadTasks()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function updateStatus(task, status) {
    try {
      setError('')
      const response = await fetch(`${API}/${task._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update task.')
      }

      setTasks(previous =>
        previous.map(item => item._id === task._id ? data.task : item)
      )
    } catch (err) {
      setError(err.message)
    }
  }

  async function dismissTask(task) {
    try {
      setError('')
      const response = await fetch(`${API}/${task._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to dismiss task.')
      }

      setTasks(previous => previous.filter(item => item._id !== task._id))
      setMessage('Skill removed from your roadmap.')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="roadmap-page">
      <Link to="/" className="roadmap-back">← Back to Dashboard</Link>

      <header className="roadmap-heading">
        <p className="roadmap-eyebrow">CAREERTRACK · SKILL DEVELOPMENT</p>
        <h1>My Learning Roadmap</h1>
        <p>Build the skills you need, one step at a time.</p>
      </header>

      <section className="roadmap-progress-card">
        <div className="roadmap-progress-info">
          <div>
            <h2>Your Progress</h2>
            <p>{completed} of {tasks.length} skills completed</p>
          </div>
          <strong>{progress}%</strong>
        </div>

        <div className="roadmap-progress-track">
          <div style={{ width: `${progress}%` }} />
        </div>
      </section>

      <section className="roadmap-add-card">
        <h2>Add a Skill to Learn</h2>
        <form onSubmit={addTask} className="roadmap-add-form">
          <input
            type="text"
            value={skill}
            onChange={event => setSkill(event.target.value)}
            placeholder="Example: React, Python, SQL..."
          />
          <button type="submit" disabled={saving || !skill.trim()}>
            {saving ? 'Adding...' : '＋ Add Skill'}
          </button>
        </form>
      </section>

      {error && <p className="roadmap-error">{error}</p>}
      {message && <p className="roadmap-message">{message}</p>}

      <section className="roadmap-tasks">
        <div className="roadmap-section-heading">
          <h2>My Learning Tasks</h2>
          <span>{tasks.length} skills</span>
        </div>

        {loading ? (
          <p>Loading your roadmap...</p>
        ) : tasks.length === 0 ? (
          <div className="roadmap-empty">
            <h3>Your roadmap is empty</h3>
            <p>Add skills you want to learn, or analyze a job to identify missing skills.</p>
            <Link to="/">Explore Jobs →</Link>
          </div>
        ) : (
          tasks.map(task => (
            <article className="roadmap-task-card" key={task._id}>
              <div className="roadmap-task-details">
                <h3>{task.skill}</h3>
                {task.sourceJobTitle && (
                  <p>Suggested for: {task.sourceJobTitle}</p>
                )}
                <span className={`roadmap-status ${task.status.toLowerCase()}`}>
                  {task.status}
                </span>
              </div>

              <div className="roadmap-task-actions">
                <button
                  type="button"
                  className="roadmap-complete-btn"
                  onClick={() => updateStatus(
                    task,
                    task.status === 'Completed' ? 'Pending' : 'Completed'
                  )}
                >
                  {task.status === 'Completed' ? 'Mark Pending' : 'Mark Completed'}
                </button>

                <button
                  type="button"
                  className="roadmap-dismiss-btn"
                  onClick={() => dismissTask(task)}
                >
                  Dismiss
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  )
}

export default LearningRoadmap
