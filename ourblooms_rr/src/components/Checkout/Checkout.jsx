
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { createOrder } from '../../services/orders'
import supabase from '../../supabase'

import '../../styles/Checkout.css'

function Checkout() {
    const navigate = useNavigate()
    const { cartItems, cartTotal, clearCart } = useCart()

    const [customer, setCustomer] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    })

    const [checkingUser, setCheckingUser] = useState(true)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        async function checkUser() {
            const { data, error } = await supabase.auth.getUser()

            if (error || !data.user) {
                navigate('/login')
                return
            }

            setCustomer((current) => ({
                ...current,
                name: data.user.user_metadata?.full_name || '',
                email: data.user.email || ''
            }))

            setCheckingUser(false)
        }

        checkUser()
    }, [navigate])

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')

        if (!customer.name.trim() || !customer.email.trim() ||
            !customer.phone.trim() || !customer.address.trim()) {
            setError('Please complete all fields.')
            return
        }

        if (!customer.email.includes('@')) {
            setError('Please enter a valid email address.')
            return
        }

        const phoneDigits = customer.phone.replace(/\D/g, '')

        if (phoneDigits.length < 10) {
            setError('Please enter a valid phone number.')
            return
        }

        setLoading(true)

        const { data, error } = await createOrder(
            customer,
            cartItems,
            cartTotal
        )

        setLoading(false)

        if (error) {
            console.error('Order error:', error)
            setError(error.message || 'We could not place your order. Please try again.')
            return
        }

        clearCart()
        navigate(`/order-confirmation/${data.id}`)
    }

    function handleChange(e) {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        })
    }

    function formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price)
    }

    if (checkingUser) {
        return (
            <main className="checkout-page">
                <p>Checking your account...</p>
            </main>
        )
    }

    if (cartItems.length === 0) {
        return (
            <main className="checkout-page">
                <h1 className="heading1">YOUR CART IS EMPTY</h1>
                <Link to="/shop" className="yellow-button">
                    SHOP NOW
                </Link>
            </main>
        )
    }

    return (
        <main className="checkout-page">

            <h1 className="heading1">CHECKOUT</h1>

            <div className="checkout-content">

                <form className="checkout-form" onSubmit={handleSubmit}>

                    <h2 className="heading2">DELIVERY INFORMATION</h2>

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={customer.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={customer.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        value={customer.phone}
                        onChange={handleChange}
                        required
                    />

                    <label>Delivery Address</label>
                    <textarea
                        name="address"
                        value={customer.address}
                        onChange={handleChange}
                        required
                    />

                    {error && <p className="checkout-error">{error}</p>}

                    <button
                        type="submit"
                        className="yellow-button"
                        disabled={loading}
                    >
                        {loading ? 'PLACING ORDER...' : 'PLACE ORDER'}
                    </button>

                </form>

                <div className="checkout-summary">

                    <h2 className="heading2">YOUR ORDER</h2>

                    {cartItems.map((item) => (
                        <div className="checkout-item" key={item.id}>
                            <p>{item.name} × {item.quantity}</p>
                            <p>{formatPrice(item.price * item.quantity)}</p>
                        </div>
                    ))}

                    <h3 className="heading3">
                        TOTAL: {formatPrice(cartTotal)}
                    </h3>

                </div>

            </div>

        </main>
    )
}

export default Checkout
