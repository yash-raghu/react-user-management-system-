import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './login.css'
import { apiFetch } from './api'

function Login() {
  const navigate = useNavigate()
  const [isRegistering, setIsRegistering] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const response = await apiFetch(
        isRegistering ? '/api/auth/register' : '/api/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        }
      )
      const data = await response.json()

      if (!response.ok) throw new Error(data.error || 'Something went wrong')

      // localStorage lets the session survive a browser refresh.
      localStorage.setItem('token', data.token)
      localStorage.setItem('currentUser', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const switchMode = () => {
    setIsRegistering(!isRegistering)
    setError('')
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>{isRegistering ? 'Create account' : 'Welcome '}</h1>
        <p>{isRegistering ? 'Create an account to access the dashboard.' : 'Log in to manage users.'}</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" minLength="8" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </div>

          {error && <p className="login-error">{error}</p>}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Please wait…' : isRegistering ? 'Create account' : 'Log in'}
          </button>
        </form>

        <button type="button" className="mode-switch" onClick={switchMode}>
          {isRegistering ? 'Already have an account? Log in' : 'Need an account? Register'}
        </button>
      </div>
    </div>
  )
}

export default Login

