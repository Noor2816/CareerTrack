import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './CareerGoals.css'

const API = 'http://localhost:5000/api/goals'

const emptyGoal = {
  targetRole: '',
  preferredLocation: '',
  jobType: 'Any',
  targetDate: '',
  objective: '',
}

export default function CareerGoals() {
  const { token } = useAuth()
  const [goal, setGoal] = useState(emptyGoal)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const loadGoal = async () => {
      try {
        const response = await fetch(API, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Could not load career goal')

        if (data.goal) {
          setGoal({
            ...emptyGoal,
            ...data.goal,
            targetDate: data.goal.targetDate
              ? data.goal.targetDate.slice(0, 10)
              : '',
          })
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (token) loadGoal()
  }, [token])

  const updateField = (field, value) => {
    setGoal(prev => ({ ...prev, [field]: value }))
  }

  const saveGoal = async (event) => {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')

    try {
      const response = await fetch(API, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...goal,
          targetDate: goal.targetDate || null,
        }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not save career goal')

      setGoal({
        ...emptyGoal,
        ...data.goal,
        targetDate: data.goal.targetDate ? data.goal.targetDate.slice(0, 10) : '',
      })
      setMessage('Your career goal has been saved successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="goals-page"><p>Loading career goals...</p></div>

  return (
    <div className="goals-page">
      <div className="goals-heading">
        <h1>Career Goals</h1>
        <p>Define your next career milestone. CareerTrack will use this to personalize your journey.</p>
      </div>

      <form className="goals-card" onSubmit={saveGoal}>
        <label>Target Job Role
          <input
            value={goal.targetRole}
            onChange={e => updateField('targetRole', e.target.value)}
            placeholder="e.g. Full Stack Developer"
          />
        </label>

        <label>Preferred Location
          <input
            value={goal.preferredLocation}
            onChange={e => updateField('preferredLocation', e.target.value)}
            placeholder="e.g. Hyderabad, Bengaluru, Remote"
          />
        </label>

        <label>Preferred Job Type
          <select value={goal.jobType} onChange={e => updateField('jobType', e.target.value)}>
            <option value="Any">Any</option>
            <option value="Full-time">Full-time</option>
            <option value="Internship">Internship</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
          </select>
        </label>

        <label>Target Date
          <input
            type="date"
            value={goal.targetDate}
            onChange={e => updateField('targetDate', e.target.value)}
          />
        </label>

        <label>Career Objective
          <textarea
            rows="5"
            value={goal.objective}
            onChange={e => updateField('objective', e.target.value)}
            placeholder="Describe what you want to achieve in your career..."
          />
        </label>

        {error && <p className="goals-error">{error}</p>}
        {message && <p className="goals-success">{message}</p>}

        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Career Goal'}
        </button>
      </form>
    </div>
  )
}
