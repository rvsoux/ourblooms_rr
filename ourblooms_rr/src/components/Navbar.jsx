
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { logOut } from '../Auth'
import supabase from '../supabase'

import hamburger from '../assets/Navbar/hamburger.png'
import close from '../assets/Navbar/close.png'

import '../styles/Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState(null)

  const { cartCount } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  async function handleLogout() {
    setLoading(true)

    const { error } = await logOut()

    setLoading(false)

    if (error) {
      console.error('Logout error:', error)
      return
    }

    setProfileOpen(false)
    setMenuOpen(false)
    navigate('/login')
  }

  function closeMenu() {
    setMenuOpen(false)
    setProfileOpen(false)
  }

  const customerName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split('@')[0] ||
    'Account'

  const initials = customerName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        Jannat
      </Link>

      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <img src={menuOpen ? close : hamburger} alt="Menu" />
      </button>

      <div className={menuOpen ? 'nav-links active' : 'nav-links'}>
        <Link to="/" onClick={closeMenu}>HOME</Link>
        <Link to="/about" onClick={closeMenu}>ABOUT</Link>
        <Link to="/gallery" onClick={closeMenu}>GALLERY</Link>
        <Link to="/shop" onClick={closeMenu}>SHOP</Link>
        <Link to="/cart" onClick={closeMenu}>CART ({cartCount})</Link>

        {user ? (
          <div className="profile-container">
            <button
              className="profile-circle"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-label="Open profile menu"
            >
              {initials}
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                <p className="profile-name">{customerName}</p>

                <Link to="/my-orders" onClick={closeMenu}>
                  MY ORDERS
                </Link>

                <button
                  onClick={handleLogout}
                  disabled={loading}
                >
                  {loading ? 'LOGGING OUT...' : 'LOG OUT'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/signup" onClick={closeMenu}>SIGN UP</Link>
            <Link to="/login" onClick={closeMenu}>LOG IN</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar

