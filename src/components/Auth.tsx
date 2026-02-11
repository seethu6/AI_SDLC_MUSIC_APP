import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import '../sec/auth.css'

const Auth: React.FC = () => {
  const navigate = useNavigate()
  const { login, isLoggedIn } = useApp()
  const [tab, setTab] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  // Redirect if already logged in
  React.useEffect(() => { 
    if (isLoggedIn) navigate('/')
  }, [isLoggedIn, navigate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!email.trim()) {
      setError('Email is required')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }
    if (!password) {
      setError('Password is required')
      return
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters')
      return
    }

    // Attempt login
    const success = login(email, password)
    if (success) {
      navigate('/')
    } else {
      setError('Invalid credentials. Please try again.')
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-section">
          <div className="logo-icon" />
          <span className="logo-text">SonicStream</span>
        </div>

        <h1 className="welcome-title">{tab === 'login' ? 'Welcome Back' : 'Create account'}</h1>
        <p className="welcome-subtitle">{tab === 'login' ? 'Sign in to continue to your music.' : 'Create a free account to start listening.'}</p>

        <div className="tab-switcher" style={{ marginTop: 16 }}>
          <button onClick={() => setTab('login')} className={`tab-btn ${tab === 'login' ? 'active' : ''}`}>Login</button>
          <button onClick={() => setTab('register')} className={`tab-btn ${tab === 'register' ? 'active' : ''}`}>Register</button>
        </div>

        <form className="login-form" onSubmit={handleSubmit} style={{ marginTop: 18 }}>
          <div className="form-group">
            <label>Email or Username</label>
            <div className="input-wrapper">
              <input value={email} onChange={e => setEmail(e.target.value)} type="text" placeholder="your@example.com" />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <input value={password} onChange={e => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} placeholder="Enter your password" />
              <svg onClick={() => setShowPassword(v => !v)} className="password-toggle" width="16" height="16" viewBox="0 0 24 24" style={{ cursor: 'pointer' }}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" fill="none"></path><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none"></circle></svg>
            </div>
          </div>

          <div className="forgot-password">
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset not implemented in demo') }}>Forgot password?</a>
          </div>

          {error && <div className="error-message" role="alert">{error}</div>}

          <button type="submit" className="submit-btn">{tab === 'login' ? 'Login' : 'Create account'}</button>
        </form>

        <div className="divider"><span>OR CONTINUE WITH</span></div>

        <div className="social-buttons">
          <button className="social-btn" onClick={() => alert('Google login not implemented')}>Continue with Google</button>
          <button className="social-btn" onClick={() => alert('Facebook login not implemented')}>Continue with Facebook</button>
        </div>
      </div>
    </div>
  )
}

export default Auth
