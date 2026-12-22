
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { logOut } from '../Auth'

import hamburger from '../assets/Navbar/hamburger.png'
import close from '../assets/Navbar/close.png'

import '../styles/Navbar.css'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    const { cartCount } = useCart()
    const navigate = useNavigate()

    async function handleLogout() {
        setLoading(true)

        const { error } = await logOut()

        setLoading(false)

        if (error) {
            console.error('Logout error:', error)
            return
        }

        setMenuOpen(false)
        navigate('/login')
    }

    return (
        <nav className="navbar">

            <Link
                to="/"
                className="navbar-logo"
                onClick={() => setMenuOpen(false)}
            >
                Jannat
            </Link>

            <button
                className="menu-button"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <img
                    src={menuOpen ? close : hamburger}
                    alt="Menu"
                />
            </button>

            <div className={menuOpen ? 'nav-links active' : 'nav-links'}>

                <Link to="/" onClick={() => setMenuOpen(false)}>
                    HOME
                </Link>

                <Link to="/about" onClick={() => setMenuOpen(false)}>
                    ABOUT
                </Link>

                <Link to="/gallery" onClick={() => setMenuOpen(false)}>
                    GALLERY
                </Link>

                <Link to="/shop" onClick={() => setMenuOpen(false)}>
                    SHOP
                </Link>

                <Link to="/cart" onClick={() => setMenuOpen(false)}>
                    CART ({cartCount})
                </Link>

                <Link to="/signup" onClick={() => setMenuOpen(false)}>
                    SIGN UP
                </Link>

                <button
                    onClick={handleLogout}
                    disabled={loading}
                >
                    {loading ? 'LOGGING OUT...' : 'LOG OUT'}
                </button>

            </div>
        </nav>
    )
}

export default Navbar
