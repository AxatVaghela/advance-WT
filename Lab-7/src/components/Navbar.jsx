import { Link } from 'react-router-dom'

function Navbar({ cartCount }) {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart">Cart {cartCount > 0 && `(${cartCount})`}</Link>
      <Link to="/reviews">Reviews</Link>
      <Link to="/counter">Counter</Link>
    </nav>
  )
}

export default Navbar
