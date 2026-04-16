import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
export default function Login(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleReady, setGoogleReady] = useState(false)
  const nav = useNavigate()

  useEffect(() => {
    // Check if Google Sign-In library is loaded
    const checkGoogleReady = () => {
      if (window.google?.accounts?.id) {
        setGoogleReady(true)
        return true
      }
      return false
    }

    if (!checkGoogleReady()) {
      // Wait a bit longer for script to load
      const timer = setTimeout(() => {
        if (checkGoogleReady()) return
        // Try again more frequently
        const checkInterval = setInterval(() => {
          if (checkGoogleReady()) {
            clearInterval(checkInterval)
          }
        }, 200)
        return () => clearInterval(checkInterval)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [])

  const guestAccess = () => {
    localStorage.setItem('token', 'guest')
    setSuccess('✓ Guest access enabled. Exploring ERP dashboard...')
    setTimeout(() => nav('/'), 800)
  }

  const signup = async ()=>{
    if (!username || !password) return setError('Please enter username and password')
    setLoading(true)
    setError('')
    try {
      const r = await fetch('/api/auth/signup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ username, password })})
      const j = await r.json()
      if(j.token){
        localStorage.setItem('token', j.token)
        setSuccess('✓ Signup successful! Welcome to ERP WEBSITE')
        setTimeout(() => nav('/'), 800)
      } else if(j.error){
        setError('Signup failed: ' + j.error)
      } else {
        setError('Signup completed. Please login.')
      }
    } catch (err) {
      setError('Server error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const login = async ()=>{
    if (!username || !password) return setError('Please enter username and password')
    setLoading(true)
    setError('')
    try {
      const r = await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ username, password })})
      const j = await r.json()
      if(j.token){
        localStorage.setItem('token', j.token)
        setSuccess('✓ Login successful!')
        setTimeout(() => nav('/'), 800)
      } else {
        setError('Invalid username or password')
      }
    } catch (err) {
      setError('Server error. Trying guest access...')
      setTimeout(() => guestAccess(), 1000)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async (response) => {
    setLoading(true)
    setError('')
    try {
      const { credential } = response
      if (!credential) return setError('Google authentication failed')
      
      const r = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_token: credential })
      })
      const j = await r.json()
      
      if (j.token) {
        localStorage.setItem('token', j.token)
        setSuccess('✓ Google sign-in successful!')
        setTimeout(() => nav('/'), 800)
      } else {
        setError(j.error || 'Google sign-in failed')
      }
    } catch (err) {
      setError('Error during Google sign-in: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const initializeGoogleSignIn = () => {
    if (!googleReady || !window.google?.accounts?.id) {
      return
    }
    try {
      fetch('/api/config', { method: 'GET', headers: { 'Accept': 'application/json' } })
        .then(r => {
          if (!r.ok) throw new Error('Failed to load config: ' + r.status)
          return r.json()
        })
        .then(cfg => {
          if (!cfg.googleClientId) {
            console.warn('Google Client ID not configured on server')
            return
          }
          window.google.accounts.id.initialize({
            client_id: cfg.googleClientId,
            callback: handleGoogleSignIn
          })
          // Render the button
          const btn = document.getElementById('google-signin-btn')
          if (btn) {
            // Clear previous content
            btn.innerHTML = ''
            window.google.accounts.id.renderButton(btn, {
              theme: 'outline',
              size: 'large',
              width: '100%',
              locale: 'en'
            })
          }
        })
        .catch(err => {
          console.error('Failed to configure Google Sign-In:', err.message)
        })
    } catch (err) {
      console.error('Error initializing Google Sign-In:', err.message)
    }
  }

  useEffect(() => {
    if (googleReady) {
      initializeGoogleSignIn()
    }
  }, [googleReady])

  return (
    <section className='card form-card login-card'>
      <div className='section-title'>
        <div>
          <h2>🔐 ERP login & access</h2>
          <p className='meta-text'>Securely authenticate with credentials, Google, or guest preview mode.</p>
        </div>
      </div>
      
      <div className='login-container'>
        <div className='login-panel'>
          <h3>📧 Email & password</h3>
          <div className='form-grid'>
            <input 
              className='input' 
              placeholder='Username or email' 
              value={username} 
              onChange={e=>setUsername(e.target.value)}
              disabled={loading}
            />
            <input 
              className='input' 
              placeholder='Password' 
              type='password' 
              value={password} 
              onChange={e=>setPassword(e.target.value)}
              disabled={loading}
            />
            <div className='form-actions'>
              <button className='button button-primary' onClick={login} disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
              <button className='button button-secondary' onClick={signup} disabled={loading}>
                {loading ? 'Signing up...' : 'Signup'}
              </button>
            </div>
          </div>
        </div>

        <div className='divider-vertical'>or</div>

        <div className='login-panel'>
          <h3>🚀 Quick access</h3>
          <div className='form-grid'>
            <div 
              id='google-signin-btn' 
              className='google-button-container'
              style={{ display: googleReady ? 'block' : 'none' }}
            />
            {!googleReady && (
              <p className='meta-text'>Loading Google Sign-In...</p>
            )}
            <button 
              className='button button-primary button-block' 
              onClick={guestAccess}
              disabled={loading}
            >
              👤 Continue as guest
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className='alert alert-error'>
          <span>⚠️ {error}</span>
        </div>
      )}
      
      {success && (
        <div className='alert alert-success'>
          <span>{success}</span>
        </div>
      )}

      <div className='info-box' style={{ marginTop: 24 }}>
        <h4>🛡️ Authentication options</h4>
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: '0.9rem' }}>
          <li><strong>Email/Password:</strong> Create account or login with credentials</li>
          <li><strong>Google Sign-In:</strong> One-click authentication with Google account</li>
          <li><strong>Guest Preview:</strong> Browse ERP without authentication (demo mode)</li>
        </ul>
      </div>
    </section>
  )
}
