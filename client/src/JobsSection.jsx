import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'

const JOBS_API = 'http://localhost:5000/api/jobs'
const APPLICATIONS_API = 'http://localhost:5000/api/applications'

function getExperienceRange(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return { min: value, max: value }
  }

  if (typeof value !== 'string' || !value.trim()) return null

  const numbers = value.match(/\d+(\.\d+)?/g)
  if (!numbers) return null

  return {
    min: Number(numbers[0]),
    max: Number(numbers[1] || numbers[0])
  }
}

function JobsSection({ onTracked }) {
  const { token } = useAuth()
  const navigate = useNavigate()

  // Restore the previous search when returning from Job Fit Analysis.
  const [savedSearchState] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem('careerTrackJobSearchState') || 'null'
      ) || {}
    } catch {
      return {}
    }
  })

  const [query, setQuery] = useState(savedSearchState.query || 'software developer')
  const [type, setType] = useState(savedSearchState.type || '')
  const [experienceFilter, setExperienceFilter] = useState(savedSearchState.experienceFilter || 'all')
  const [jobs, setJobs] = useState(savedSearchState.jobs || [])
  const [page, setPage] = useState(savedSearchState.page || 1)
  const [hasMore, setHasMore] = useState(savedSearchState.hasMore || false)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const [tracking, setTracking] = useState(null)
  const [trackedJobs, setTrackedJobs] = useState(savedSearchState.trackedJobs || [])
  const [message, setMessage] = useState('')

  const analyzeJob = (job) => {
    sessionStorage.setItem(
      'careerTrackJobSearchState',
      JSON.stringify({
        query,
        type,
        experienceFilter,
        jobs,
        page,
        hasMore,
        trackedJobs
      })
    )

    navigate('/job-fit', { state: { job } })
  }

  const fetchJobs = async (pageNumber, append = false) => {
    const params = new URLSearchParams({
      query: query.trim(),
      page: String(pageNumber)
    })

    if (type) params.set('type', type)

    const response = await fetch(`${JOBS_API}?${params.toString()}`)

    if (!response.ok) {
      throw new Error('Unable to fetch jobs. Please try again.')
    }

    const data = await response.json()
    const results = Array.isArray(data.results) ? data.results : []

    setJobs(previous => append ? [...previous, ...results] : results)
    setPage(pageNumber)
    setHasMore(Boolean(data.hasMore))

    if (!append && results.length === 0) {
      setMessage('No jobs found. Try another search keyword.')
    }

    if (append && results.length === 0) {
      setHasMore(false)
      setMessage('No more jobs available.')
    }
  }

  const searchJobs = async (e) => {
    e.preventDefault()

    if (!query.trim()) {
      setError('Please enter a job title or skill.')
      return
    }

    setLoading(true)
    setError('')
    setMessage('')
    setJobs([])
    setPage(1)
    setHasMore(false)

    try {
      await fetchJobs(1)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const loadMoreJobs = async () => {
    if (loadingMore || !hasMore) return

    setLoadingMore(true)
    setError('')
    setMessage('')

    try {
      await fetchJobs(page + 1, true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingMore(false)
    }
  }

  const trackJob = async (job) => {
    setTracking(job.id)
    setError('')
    setMessage('')

    try {
      const response = await fetch(APPLICATIONS_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          company: job.company,
          role: job.title,
          status: 'Applied'
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not track this job.')
      }

      setTrackedJobs(previous => [...previous, job.id])
      setMessage(`${job.title} at ${job.company} was added to your tracker.`)

      if (onTracked) await onTracked()
    } catch (err) {
      setError(err.message)
    } finally {
      setTracking(null)
    }
  }

  const filteredJobs = jobs.filter(job => {
    if (experienceFilter === 'all') return true

    const experienceText = String(job.experienceYears ?? '').toLowerCase()
    const range = getExperienceRange(job.experienceYears)

    if (experienceFilter === 'fresher') {
      return (
        experienceText.includes('fresher') ||
        experienceText.includes('entry level') ||
        experienceText.includes('entry-level') ||
        (range !== null && range.min === 0 && range.max === 0)
      )
    }

    if (!range) return false

    if (experienceFilter === '0-2') {
      return range.min <= 2 && range.max <= 2
    }

    if (experienceFilter === '3+') {
      return range.min >= 3
    }

    return true
  })

  return (
    <section className="jobs-section">
      <div className="section-heading">
        <div>
          <h2>Find Jobs</h2>
          <p>Discover opportunities and track the jobs you apply for.</p>
        </div>
      </div>

      <form className="jobs-search-form" onSubmit={searchJobs}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search jobs, skills or companies"
        />

        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="">All job types</option>
          <option value="internship">Internship</option>
          <option value="full-time">Full-time</option>
        </select>

        <select
          value={experienceFilter}
          onChange={e => setExperienceFilter(e.target.value)}
        >
          <option value="all">All experience levels</option>
          <option value="fresher">Freshers</option>
          <option value="0-2">0–2 years</option>
          <option value="3+">3+ years</option>
        </select>

        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search Jobs'}
        </button>
      </form>

      {error && <p className="error-msg">{error}</p>}
      {message && <p className="jobs-message">{message}</p>}

      {!loading && jobs.length > 0 && (
        <p className="jobs-result-count">
          Showing {filteredJobs.length} of {jobs.length} loaded jobs
        </p>
      )}

      {loading && <p className="jobs-info">Finding jobs for you...</p>}

      {!loading && jobs.length === 0 && !error && (
        <p className="jobs-info">
          Search for a role or skill to discover available opportunities.
        </p>
      )}

      {!loading && jobs.length > 0 && filteredJobs.length === 0 && (
        <p className="jobs-info">
          No jobs match this experience filter. Try another experience level.
        </p>
      )}

      <div className="jobs-grid">
        {filteredJobs.map(job => {
          const alreadyTracked = trackedJobs.includes(job.id)

          return (
            <article className="job-card" key={job.id}>
              <div className="job-card-top">
                <span className="job-type">{job.type || 'Job'}</span>
                <span className="job-date">{job.posted || 'Date unavailable'}</span>
              </div>

              <h3>{job.title}</h3>
              <p className="job-company">{job.company}</p>

              <p className="job-detail">
                <span>Location:</span> {job.city || 'Not specified'}
              </p>

              {job.experienceYears !== undefined &&
                job.experienceYears !== null && (
                  <p className="job-detail">
                    <span>Experience:</span> {job.experienceYears}
                  </p>
                )}

              {job.salaryLakhsPerYear && (
                <p className="job-detail">
                  <span>Salary:</span> {job.salaryLakhsPerYear} LPA
                </p>
              )}

              {job.skills && (
                <p className="job-skills">
                  <strong>Skills:</strong> {Array.isArray(job.skills) ? job.skills.join(', ') : job.skills}
                </p>
              )}

              <div className="job-actions">
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="job-apply-btn"
                  >
                    Apply ↗
                  </a>
                ) : (
                  <span className="job-no-link">Apply link unavailable</span>
                )}

                <button
                  type="button"
                  className="job-track-btn"
                  onClick={() => trackJob(job)}
                  disabled={tracking === job.id || alreadyTracked}
                >
                  {alreadyTracked
                    ? 'Added to Tracker'
                    : tracking === job.id
                      ? 'Saving...'
                      : 'Track as Applied'}
                </button>

                <button
                  type="button"
                  className="job-analyze-btn"
                  onClick={() => analyzeJob(job)}
                >
                  Analyze Fit
                </button>
              </div>
            </article>
          )
        })}
      </div>

      {!loading && hasMore && (
        <div className="load-more-container">
          <button
            type="button"
            className="load-more-btn"
            onClick={loadMoreJobs}
            disabled={loadingMore}
          >
            {loadingMore ? 'Loading...' : 'Load More Jobs'}
          </button>
        </div>
      )}

      {!loading && jobs.length > 0 && !hasMore && (
        <p className="jobs-info">
          You have reached the end of the available jobs.
        </p>
      )}
    </section>
  )
}

export default JobsSection
