
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getOrderById } from '../../services/orders'
import supabase from '../../supabase'

import '../../styles/OrderConfirmation.css'

function OrderConfirmation() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        async function loadOrder() {
            const { data: userData, error: userError } =
                await supabase.auth.getUser()

            if (userError || !userData.user) {
                navigate('/login')
                return
            }

            const { data, error } = await getOrderById(id)

            if (error || !data) {
                setError(true)
            } else {
                setOrder(data)
            }

            setLoading(false)
        }

        loadOrder()
    }, [id, navigate])

    function formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price)
    }

    if (loading) {
        return (
            <main className="confirmation-page">
                <p>Loading order...</p>
            </main>
        )
    }

    if (error || !order) {
        return (
            <main className="confirmation-page">
                <h1 className="heading1">ORDER NOT FOUND</h1>

                <Link to="/shop" className="yellow-button">
                    RETURN TO SHOP
                </Link>
            </main>
        )
    }

    return (
        <main className="confirmation-page">

            <p className="eyebrow">ORDER COMPLETE</p>

            <h1 className="heading1">
                THANK YOU, {order.customer_name}!
            </h1>

            <p className="paragraph1">
                Your order has been placed successfully.
            </p>

            <div className="confirmation-details">

                <h2 className="heading2">ORDER DETAILS</h2>

                <p>Order Number: #{order.id}</p>

                {order.order_items.map((item) => (
                    <div className="confirmation-item" key={item.id}>
                        <p>
                            {item.products?.name || 'Product'} × {item.quantity}
                        </p>

                        <p>
                            {formatPrice(item.unit_price * item.quantity)}
                        </p>
                    </div>
                ))}

                <h3 className="heading3">
                    TOTAL: {formatPrice(order.total)}
                </h3>

                <div className="confirmation-address">
                    <h3 className="heading3">DELIVERY ADDRESS</h3>
                    <p>{order.address}</p>
                </div>

            </div>

            <Link to="/shop" className="yellow-button">
                CONTINUE SHOPPING
            </Link>

        </main>
    )
}

export default OrderConfirmation
