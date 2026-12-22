
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getMyOrders } from '../../services/orders'
import supabase from '../../supabase'

import '../../styles/MyOrders.css'

function MyOrders() {
  const navigate = useNavigate()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadOrders() {
      const { data: userData, error: userError } =
        await supabase.auth.getUser()

      if (userError || !userData.user) {
        navigate('/login')
        return
      }

      const { data, error } = await getMyOrders()

      if (error) {
        setError(error.message)
      } else {
        setOrders(data || [])
      }

      setLoading(false)
    }

    loadOrders()
  }, [navigate])

  function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  if (loading) {
    return (
      <main className="my-orders">
        <p>Loading orders...</p>
      </main>
    )
  }

  return (
    <main className="my-orders">
      <p className="eyebrow">YOUR ACCOUNT</p>
      <h1 className="heading1">MY ORDERS</h1>

      {error && <p>{error}</p>}

      {!error && orders.length === 0 && (
        <div className="no-orders">
          <p className="paragraph1">
            You haven't placed any orders yet.
          </p>

          <Link to="/shop" className="yellow-button">
            SHOP NOW
          </Link>
        </div>
      )}

      {orders.map((order) => (
        <div className="my-order-card" key={order.id}>
          <h2 className="heading3">ORDER #{order.id}</h2>

          <p>
            Date: {new Date(order.created_at).toLocaleDateString()}
          </p>

          {order.order_items?.map((item) => (
            <div className="my-order-item" key={item.id}>
              <span>
                {item.products?.name || 'Product'} × {item.quantity}
              </span>

              <span>
                {formatPrice(item.unit_price * item.quantity)}
              </span>
            </div>
          ))}

          <h3 className="heading3">
            TOTAL: {formatPrice(order.total)}
          </h3>

          <div className="order-address">
            <strong>DELIVERY ADDRESS</strong>
            <p>{order.address}</p>
          </div>
        </div>
      ))}

      <Link to="/shop" className="yellow-button">
        CONTINUE SHOPPING
      </Link>
    </main>
  )
}

export default MyOrders


