import { useState, useContext } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function Signup() {
  const { signedIn, register } = useContext(AppContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  if (signedIn) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!register({ name, email, password })) {
      setError('Please enter name, email, and password.')
      return
    }
    navigate('/')
  }

  return (
    <div className="app-shell auth-shell">
      <div className="auth-card">
        <h1>Sign Up</h1>
        <p>Create an account to order instantly.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Name
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Create password" />
          </label>
          {error && <p className="empty-state">{error}</p>}
          <button type="submit" className="primary full-width">
            Create account
          </button>
        </form>
        <div className="auth-switch">
          Already have an account?{' '}
          <button type="button" className="link-button" onClick={() => navigate('/login')}>
            Login
          </button>
        </div>
      </div>
    </div>
  )
}

export default Signup
