import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Reviews from './pages/Reviews'
import Counter from './pages/Counter'
import './App.css'

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  return (
    <div className="app">
      <Navbar cartCount={cart.length} />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cartItems={cart} />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/counter" element={<Counter />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
