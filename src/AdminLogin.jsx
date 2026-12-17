
import { useState } from 'react'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import { supabase } from './supabase'
import "./Adminlogin.css"

const CAPTCHA_SITE_KEY = 'e2300604-3014-4536-8fdc-5a88acc02696'

function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e) {
    e.preventDefault()

    if (!captchaToken) {
      setError('Please complete the CAPTCHA verification.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
        options: {
          captchaToken
        }
      })

      if (error) {
        setError(error.message)
        setCaptchaToken('')
        return
      }

      const { data: role, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', data.user.id)
        .eq('role', 'admin')
        .maybeSingle()

      if (roleError || !role) {
        await supabase.auth.signOut()
        setError('You are not authorized as an administrator.')
        return
      }

      window.location.href = '/admin'
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setCaptchaToken('')
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogleLogin() {
    setError('')

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/admin'
      }
    })

    if (error) setError(error.message)
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>RIFT <span>ASCEND</span></h1>
        <p>ADMINISTRATION PORTAL</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            required
          />

          <HCaptcha
            sitekey={CAPTCHA_SITE_KEY}
            onVerify={(token) => setCaptchaToken(token)}
            onExpire={() => setCaptchaToken('')}
            onError={() => {
              setCaptchaToken('')
              setError('CAPTCHA failed to load. Please refresh and try again.')
            }}
          />

          {error && <p className="admin-error">{error}</p>}

          <button type="submit" disabled={loading || !captchaToken}>
            {loading ? 'Signing in...' : 'SIGN IN'}
          </button>
        </form>

        <div className="admin-divider">OR</div>

        <button
          type="button"
          className="google-login"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>
      </div>
    </div>
  )
}

export default AdminLogin

