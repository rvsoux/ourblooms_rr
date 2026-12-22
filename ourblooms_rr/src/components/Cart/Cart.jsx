import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

import '../../styles/Cart.css'

function Cart() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        cartTotal
    } = useCart()

    function formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price)
    }

    return (
        <main className="cart-page">

            <h1 className="heading1">YOUR CART</h1>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <p className="paragraph1">Your cart is empty.</p>
                    <Link to="/shop" className="yellow-button">
                        CONTINUE SHOPPING
                    </Link>
                </div>
            ) : (
                <>
                    <div className="cart-items">

                        {cartItems.map((item) => (
                            <div className="cart-item" key={item.id}>

                                <img
                                    className="cart-item-image"
                                    src={item.image_url}
                                    alt={item.name}
                                />

                                <div className="cart-item-info">
                                    <h2 className="heading3">
                                        {item.name}
                                    </h2>

                                    <p className="paragraph2">
                                        {formatPrice(item.price)}
                                    </p>
                                </div>

                                <div className="cart-quantity">
                                    <button
                                        onClick={() =>
                                            updateQuantity(item.id, item.quantity - 1)
                                        }
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(item.id, item.quantity + 1)
                                        }
                                    >
                                        +
                                    </button>
                                </div>

                                <p className="paragraph2">
                                    {formatPrice(item.price * item.quantity)}
                                </p>

                                <button
                                    className="remove-item"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    REMOVE
                                </button>

                            </div>
                        ))}

                    </div>

                    <div className="cart-total">
                        <h2 className="heading2">
                            TOTAL: {formatPrice(cartTotal)}
                        </h2>

                        <Link to="/checkout" className="yellow-button">
                            PROCEED TO CHECKOUT
                        </Link>
                    </div>
                </>
            )}

        </main>
    )
}

export default Cart