import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Products from './pages/Products'
import Reviews from './pages/Reviews'
import UseRefForm from './pages/UseRefForm'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/useref-form" element={<UseRefForm />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
