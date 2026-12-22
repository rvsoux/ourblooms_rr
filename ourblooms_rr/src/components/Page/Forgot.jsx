
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { forgotPassword } from '../../Auth'
import forgotImage from '../../assets/Forgot/Image.png'
import '../../styles/Forgot.css'

function Forgot() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Send password recovery code
  async function handleForgotPassword(e) {
    e.preventDefault()

    setMessage('')
    setLoading(true)

    try {
      const { error } = await forgotPassword(email)

      if (error) {
        setMessage(error.message)
      } else {
        setMessage(
          'A verification code has been requested. Check your email.'
        )
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="forgot-page">

      <div className="auth-image">
        <img src={forgotImage} alt="Our Blooms flowers" />
      </div>

      <div className="auth-content">
        <h1 className="heading1">FORGOT PASSWORD?</h1>

        <p className="paragraph2">
          Enter your email address and we will send you an
          8-digit verification code to reset your password.
        </p>

        <form className="auth-form" onSubmit={handleForgotPassword}>

          <div className="auth-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            className="yellow-button"
            type="submit"
            disabled={loading}
          >
            {loading ? 'SENDING CODE...' : '• SEND CODE'}
          </button>

          {message && (
            <p className="paragraph2" role="status">
              {message}
            </p>
          )}

        </form>

        <div className="auth-links">
          <p>
            Remember your password? <Link to="/login">Log In</Link>
          </p>

          <p>
            Already received your code?{' '}
            <Link to="/update">Update Password</Link>
          </p>
        </div>
      </div>

    </main>
  )
}

export default Forgot
