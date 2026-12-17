import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import './JobFitAnalysis.css'

const PROFILE_API = 'http://localhost:5000/api/profile'
const ROADMAP_API = 'http://localhost:5000/api/roadmap'

function normalizeSkills(value) {
  if (!value) return []

  let items = []

  if (Array.isArray(value)) {
    items = value.map(item => {
      if (typeof item === 'string') return item
      return item?.name || ''
    })
  } else if (typeof value === 'string') {
    items = value.split(/[,;|]/)
  }

  return [...new Set(
    items
      .map(skill => String(skill).trim())
      .filter(Boolean)
      .map(skill => skill.toLowerCase())
  )]
}

function displaySkill(skill) {
  return skill.replace(/\b\w/g, character => character.toUpperCase())
}

function JobFitAnalysis() {
  const { token } = useAuth()
  const location = useLocation()
  const job = location.state?.job

  const [profileSkills, setProfileSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addedSkills, setAddedSkills] = useState([])
  const [addingSkill, setAddingSkill] = useState('')
  const [roadmapMessage, setRoadmapMessage] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch(PROFILE_API, {
          headers: { Authorization: `Bearer ${token}` }
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load your profile.')
        }

        setProfileSkills(normalizeSkills(data.profile?.skills))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (token) fetchProfile()
  }, [token])

  async function addToRoadmap(skill) {
    try {
      setAddingSkill(skill)
      setRoadmapMessage('')
      setError('')

      const response = await fetch(ROADMAP_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          skill: displaySkill(skill),
          sourceJobTitle: job.title || ''
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add skill.')
      }

      setAddedSkills(previous => [...previous, skill])
      setRoadmapMessage(`${displaySkill(skill)}: ${data.message}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setAddingSkill('')
    }
  }

  if (!job) {
    return (
      <main className="job-fit-page">
        <h2>No job selected</h2>
        <p>Open Find Jobs and select Analyze Fit on a job card.</p>
        <Link to="/">Back to Dashboard</Link>
      </main>
    )
  }

  const requiredSkills = normalizeSkills(job.skills)
  const matchedSkills = requiredSkills.filter(skill => profileSkills.includes(skill))
  const missingSkills = requiredSkills.filter(skill => !profileSkills.includes(skill))
  const hasSkillData = requiredSkills.length > 0
  const matchPercentage = hasSkillData
    ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
    : null

  return (
    <main className="job-fit-page">
      <Link className="job-fit-back" to="/">← Back to Find Jobs</Link>

      <header className="job-fit-heading">
        <p className="job-fit-eyebrow">CAREERTRACK · JOB FIT ANALYSIS</p>
        <h1>{job.title}</h1>
        <p>{job.company} · {job.city || 'Location not specified'}</p>
      </header>

      {loading && <p className="job-fit-status">Analyzing your profile...</p>}
      {error && <p className="job-fit-error">{error}</p>}
      {roadmapMessage && (
        <p className="roadmap-success-message">{roadmapMessage}</p>
      )}

      {!loading && !error && (
        <>
          {!hasSkillData ? (
            <section className="job-fit-card">
              <h2>Skill data unavailable</h2>
              <p>
                This job listing does not provide identifiable required skills,
                so a reliable match percentage cannot be calculated.
              </p>
            </section>
          ) : (
            <>
              <section className="job-fit-card job-fit-score-card">
                <div>
                  <p className="job-fit-eyebrow">YOUR SKILL MATCH</p>
                  <h2>{matchPercentage}%</h2>
                  <p>
                    You match {matchedSkills.length} out of {requiredSkills.length} identified job skills.
                  </p>
                </div>
                <div className="job-fit-progress">
                  <div style={{ width: `${matchPercentage}%` }} />
                </div>
              </section>

              <div className="job-fit-columns">
                <section className="job-fit-card">
                  <h2>Matching Skills ({matchedSkills.length})</h2>
                  {matchedSkills.length ? (
                    <ul className="job-fit-skill-list matched">
                      {matchedSkills.map(skill => (
                        <li key={skill}>✓ {displaySkill(skill)}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>No matching skills identified yet.</p>
                  )}
                </section>

                <section className="job-fit-card">
                  <h2>Skills to Learn ({missingSkills.length})</h2>
                  {missingSkills.length ? (
                    <ul className="job-fit-skill-list missing roadmap-missing-list">
                      {missingSkills.map(skill => (
                        <li key={skill}>
                          <span>＋ {displaySkill(skill)}</span>
                          <button
                            type="button"
                            className="add-roadmap-btn"
                            disabled={addingSkill === skill || addedSkills.includes(skill)}
                            onClick={() => addToRoadmap(skill)}
                          >
                            {addedSkills.includes(skill)
                              ? '✓ Added'
                              : addingSkill === skill
                                ? 'Adding...'
                                : 'Add to Roadmap'}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>You have all the identified skills listed for this job.</p>
                  )}
                </section>
              </div>
            </>
          )}

          <section className="job-fit-card">
            <h2>Your Profile Skills</h2>
            {profileSkills.length ? (
              <p>{profileSkills.map(displaySkill).join(', ')}</p>
            ) : (
              <p>No skills are saved in your profile yet. Add skills in My Profile to get a useful comparison.</p>
            )}
            <Link to="/profile">Update My Profile →</Link>
          </section>

          <section className="job-fit-card">
            <Link to="/roadmap">View My Learning Roadmap →</Link>
          </section>
        </>
      )}
    </main>
  )
}

export default JobFitAnalysis
