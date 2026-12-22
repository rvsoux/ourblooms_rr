
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { verifyResetCode, updatePassword } from '../../Auth'
import logo from '../../assets/Logo/Image.png'
import '../../styles/Update.css'

function Update() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Verify code and update password
  async function handleUpdate(e) {
    e.preventDefault()

    setMessage('')

    if (!/^\d{8}$/.test(code)) {
      setMessage('Please enter a valid 8-digit verification code.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      // Verify the recovery code
      const { error: verifyError } = await verifyResetCode(email, code)

      if (verifyError) {
        setMessage(verifyError.message)
        return
      }

      // Update the password
      const { error: updateError } = await updatePassword(password)

      if (updateError) {
        setMessage(updateError.message)
        return
      }

      setMessage('Your password has been updated successfully!')

      setTimeout(() => {
        navigate('/login')
      }, 2000)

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
    <main className="update-page">

      <div className="update-container">

        <img
          src={logo}
          alt="Our Blooms Logo"
          className="update-logo"
        />

        <h1 className="heading1">UPDATE PASSWORD</h1>

        <p className="paragraph2 update-description">
          Enter the 8-digit verification code sent to your email.
        </p>

        <form className="update-form" onSubmit={handleUpdate}>

          <div className="update-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="update-field">
            <label htmlFor="code">Verification Code</label>
            <input
              type="text"
              id="code"
              name="code"
              placeholder="Enter your 8-digit code"
              value={code}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, '').slice(0, 8))
              }
              maxLength="8"
              inputMode="numeric"
              required
            />
          </div>

          <div className="update-field">
            <label htmlFor="password">New Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="update-field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="yellow-button"
            disabled={loading}
          >
            {loading ? 'UPDATING...' : 'UPDATE PASSWORD'}
          </button>

          {message && (
            <p className="paragraph2 update-message" role="status">
              {message}
            </p>
          )}

        </form>

        <div className="auth-links">
          <p>
            Remember your password? <Link to="/login">Log In</Link>
          </p>
        </div>

      </div>

    </main>
  )
}

export default Update
