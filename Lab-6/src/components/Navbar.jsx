import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">FurniStore</Link>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/reviews">Reviews</Link>
    </nav>
  )
}

export default Navbar
