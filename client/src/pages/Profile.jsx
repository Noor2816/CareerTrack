import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './Profile.css'

const API = 'http://localhost:5000/api/profile'

const emptyProfile = {
  fullName: '',
  phone: '',
  education: {
    degree: '',
    fieldOfStudy: '',
    institution: '',
    graduationYear: '',
  },
  skills: [],
  projects: [],
  certifications: [],
  experience: [],
  interests: [],
  summary: '',
}

export default function Profile() {
  const { token } = useAuth()
  const [profile, setProfile] = useState(emptyProfile)
  const [skillName, setSkillName] = useState('')
  const [skillLevel, setSkillLevel] = useState('Beginner')
  const [interestInput, setInterestInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(API, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Could not load profile')
        if (data.profile) {
          setProfile({
            ...emptyProfile,
            ...data.profile,
            education: { ...emptyProfile.education, ...data.profile.education },
            skills: data.profile.skills || [],
            projects: data.profile.projects || [],
            certifications: data.profile.certifications || [],
            experience: data.profile.experience || [],
            interests: data.profile.interests || [],
          })
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (token) loadProfile()
  }, [token])

  const updateField = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }))
  }

  const updateEducation = (field, value) => {
    setProfile(prev => ({
      ...prev,
      education: { ...prev.education, [field]: value },
    }))
  }

  const addSkill = () => {
    const name = skillName.trim()
    if (!name) return
    if (profile.skills.some(skill => skill.name.toLowerCase() === name.toLowerCase())) {
      setError('This skill is already added.')
      return
    }
    updateField('skills', [...profile.skills, { name, level: skillLevel }])
    setSkillName('')
    setError('')
  }

  const removeSkill = (index) => {
    updateField('skills', profile.skills.filter((_, i) => i !== index))
  }

  const addInterest = () => {
    const interest = interestInput.trim()
    if (!interest) return
    updateField('interests', [...profile.interests, interest])
    setInterestInput('')
  }

  const removeInterest = (index) => {
    updateField('interests', profile.interests.filter((_, i) => i !== index))
  }

  const saveProfile = async (event) => {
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
        body: JSON.stringify(profile),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not save profile')
      setProfile(prev => ({ ...prev, ...data.profile }))
      setMessage('Your profile has been saved successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="profile-page"><p>Loading profile...</p></div>

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <div>
          <h1>My Profile</h1>
          <p>Build your professional identity and showcase your skills.</p>
        </div>
      </div>

      <form onSubmit={saveProfile}>
        <section className="profile-card">
          <h2>Personal Information</h2>
          <div className="profile-grid">
            <label>Full Name
              <input value={profile.fullName} onChange={e => updateField('fullName', e.target.value)} placeholder="Your full name" />
            </label>
            <label>Phone Number
              <input value={profile.phone} onChange={e => updateField('phone', e.target.value)} placeholder="Your phone number" />
            </label>
          </div>
          <label>Professional Summary
            <textarea value={profile.summary} onChange={e => updateField('summary', e.target.value)} placeholder="Write a short introduction about yourself..." rows="4" />
          </label>
        </section>

        <section className="profile-card">
          <h2>Education</h2>
          <div className="profile-grid">
            <label>Degree
              <input value={profile.education.degree} onChange={e => updateEducation('degree', e.target.value)} placeholder="B.Tech" />
            </label>
            <label>Field of Study
              <input value={profile.education.fieldOfStudy} onChange={e => updateEducation('fieldOfStudy', e.target.value)} placeholder="Computer Science" />
            </label>
            <label>Institution
              <input value={profile.education.institution} onChange={e => updateEducation('institution', e.target.value)} placeholder="College name" />
            </label>
            <label>Graduation Year
              <input value={profile.education.graduationYear} onChange={e => updateEducation('graduationYear', e.target.value)} placeholder="2027" />
            </label>
          </div>
        </section>

        <section className="profile-card">
          <h2>Skills</h2>
          <div className="profile-add-row">
            <input value={skillName} onChange={e => setSkillName(e.target.value)} placeholder="Enter a skill (e.g. React)" />
            <select value={skillLevel} onChange={e => setSkillLevel(e.target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            <button type="button" onClick={addSkill}>Add Skill</button>
          </div>
          <div className="profile-tags">
            {profile.skills.map((skill, index) => (
              <span className="profile-tag" key={`${skill.name}-${index}`}>
                {skill.name} · {skill.level}
                <button type="button" onClick={() => removeSkill(index)}>×</button>
              </span>
            ))}
          </div>
        </section>

        <section className="profile-card">
          <h2>Interests</h2>
          <div className="profile-add-row">
            <input value={interestInput} onChange={e => setInterestInput(e.target.value)} placeholder="e.g. Web Development, AI/ML" />
            <button type="button" onClick={addInterest}>Add Interest</button>
          </div>
          <div className="profile-tags">
            {profile.interests.map((interest, index) => (
              <span className="profile-tag" key={`${interest}-${index}`}>
                {interest}
                <button type="button" onClick={() => removeInterest(index)}>×</button>
              </span>
            ))}
          </div>
        </section>

        {error && <p className="profile-error">{error}</p>}
        {message && <p className="profile-success">{message}</p>}
        <button className="profile-save" type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  )
}
