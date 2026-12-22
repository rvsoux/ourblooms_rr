
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logIn } from '../../Auth'
import loginImage from '../../assets/LogIn/Image.png'
import '../../styles/LogIn.css'

function LogIn() {
  const navigate = useNavigate()
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogIn(e) {
    e.preventDefault()

    const email = e.target.email.value
    const password = e.target.password.value

    setLoading(true)
    setMessage('')

    try {
      const { error } = await logIn(email, password)

      if (error) {
        setMessage(error.message)
      } else {
        navigate('/')
      }
    } catch (error) {
      setMessage('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">

      <div className="auth-image">
        <img src={loginImage} alt="White lily flowers" />
      </div>

      <div className="auth-content">
        <h1 className="heading1">LOG IN</h1>

        <p className="paragraph2">
          Welcome back! Log in to your account.
        </p>

        <form className="auth-form" onSubmit={handleLogIn}>

          <div className="auth-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            className="yellow-button"
            type="submit"
            disabled={loading}
          >
            {loading ? 'LOGGING IN...' : '• LOG IN'}
          </button>

          {message && (
            <p className="paragraph2">{message}</p>
          )}

        </form>

        <div className="auth-links">
          <Link to="/forgot-password">Forgot your password?</Link>

          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>

    </main>
  )
}

export default LogIn
