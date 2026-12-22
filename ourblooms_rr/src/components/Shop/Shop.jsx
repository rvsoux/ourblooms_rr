
import { useEffect, useState } from 'react'
import { getProducts } from '../../services/products'
import { useCart } from '../../context/CartContext'

import image1 from '../../assets/Gallery/Image-1.png'
import image2 from '../../assets/Gallery/Image-2.png'
import image3 from '../../assets/Gallery/Image-3.png'
import image4 from '../../assets/Gallery/Image-4.png'
import image5 from '../../assets/Gallery/Image-5.png'
import image6 from '../../assets/Gallery/Image-6.png'
import image7 from '../../assets/Gallery/Image-7.png'
import image8 from '../../assets/Gallery/Image-8.png'
import image9 from '../../assets/Gallery/Image-9.png'

import '../../styles/Shop.css'

const productImages = {
    'Dawn Bloom': image1,
    'Solstice Stems': image2,
    'Whisper Greens': image3,
    'Clarity Petals': image4,
    'River Stone': image5,
    'Moonlit Meadow': image6,
    'Ember Leaf': image7,
    'Skyline Bloom': image8,
    'Still Waters': image9
}

function Shop() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const { addToCart } = useCart()

    useEffect(() => {
        async function loadProducts() {
            const { data, error } = await getProducts()

            if (error) {
                console.error('Products error:', error)
                setError('Could not load products. Try again later.')
            } else {
                console.log('Products loaded:', data)
                setProducts(data)
            }

            setLoading(false)
        }

        loadProducts()
    }, [])

    function formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price)
    }

    return (
        <main className="shop-page">

            <section className="shop-header">
                <p className="eyebrow">OUR COLLECTION</p>
                <h1 className="heading1">SHOP OUR BLOOMS</h1>
                <p className="paragraph1">
                    Discover our collection of beautiful floral arrangements.
                </p>
            </section>

            <section className="shop-products">

                {loading && <p>Loading products...</p>}

                {error && <p className="shop-error">{error}</p>}

                {!loading && !error && (
                    <div className="shop-grid">

                        {products.map((product) => (
                            <div className="shop-card" key={product.id}>

                                <img
                                    src={productImages[product.name]}
                                    alt={product.name}
                                />

                                <h2 className="heading3">
                                    {product.name}
                                </h2>

                                <p className="paragraph2">
                                    {formatPrice(product.price)}/Bunch
                                </p>

                                <button
                                    className="yellow-button"
                                    onClick={() => addToCart(product)}
                                    disabled={product.stock <= 0}
                                >
                                    {product.stock <= 0
                                        ? 'SOLD OUT'
                                        : 'ADD TO CART'}
                                </button>

                            </div>
                        ))}

                    </div>
                )}

            </section>

        </main>
    )
}

export default Shop
