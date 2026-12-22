
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './components/Home/Home'
import About from './components/About/About'
import Gallery from './components/Gallery/Gallery'

import SignUp from './components/Page/SignUp'
import LogIn from './components/Page/LogIn'
import Forgot from './components/Page/Forgot'
import Update from './components/Page/Update'
import MyOrders from './components/Page/MyOrders'

import Shop from './components/Shop/Shop'
import Cart from './components/Cart/Cart'
import Checkout from './components/Checkout/Checkout'
import OrderConfirmation from './components/OrderConfirmation/OrderConfirmation'

import { CartProvider } from './context/CartContext'

import './App.css'

function App() {
  return (
    <CartProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<><Home /><Footer /></>} />
        <Route path="/about" element={<><About /><Footer /></>} />
        <Route path="/gallery" element={<><Gallery /><Footer /></>} />

        <Route path="/shop" element={<><Shop /><Footer /></>} />
        <Route path="/cart" element={<><Cart /><Footer /></>} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />

        <Route path="/my-orders" element={<><MyOrders /><Footer /></>} />

        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/forgot-password" element={<Forgot />} />
        <Route path="/update" element={<Update />} />
      </Routes>
    </CartProvider>
  )
}

export default App

