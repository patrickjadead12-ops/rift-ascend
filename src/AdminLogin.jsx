
import { useState } from 'react'
import { supabase } from './supabase'
import "./Adminlogin.css";

function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      setError(error.message)
      setLoading(false)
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
      setLoading(false)
      return
    }

    window.location.href = '/admin'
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

          {error && <p className="admin-error">{error}</p>}

          <button type="submit" disabled={loading}>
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
